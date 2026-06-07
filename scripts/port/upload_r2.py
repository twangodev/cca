#!/usr/bin/env python3
"""
upload_r2.py — upload manifest assets to a Cloudflare R2 bucket.

Reads scripts/port/r2_manifest.json (produced by build_r2_manifest.py) and
uploads each asset to the configured R2 bucket via the S3-compatible API
(boto3), setting the correct Content-Type per object so PDFs/images serve
inline. Each object is stored under its manifest `key`, so it resolves at
`/files/<key>` once the bucket is served from that route.

This script is NOT run as part of the port (no credentials in this
environment). It is provided + documented for the operator.

Requirements:
    pip install boto3        # only needed to run THIS script

Required environment variables:
    R2_ACCOUNT_ID         Cloudflare account id (for the endpoint URL)
    R2_ACCESS_KEY_ID      R2 access key id
    R2_SECRET_ACCESS_KEY  R2 secret access key
    R2_BUCKET             target bucket name

Optional environment variables:
    R2_ENDPOINT           override endpoint (default:
                          https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com)
    R2_KEY_PREFIX         prefix prepended to every object key (default: "")

Usage:
    pip install boto3
    export R2_ACCOUNT_ID=...        R2_ACCESS_KEY_ID=...
    export R2_SECRET_ACCESS_KEY=... R2_BUCKET=cca-files
    python3 scripts/port/upload_r2.py                 # upload everything
    python3 scripts/port/upload_r2.py --dry-run       # list what would upload
    python3 scripts/port/upload_r2.py --overwrite     # re-upload even if present
    python3 scripts/port/upload_r2.py --concurrency 16

By default an object is skipped if a same-size object already exists at the
key (cheap idempotency via HEAD); pass --overwrite to force re-upload.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_MANIFEST = SCRIPT_DIR / "r2_manifest.json"


def make_client():
    """Create a boto3 S3 client pointed at the R2 endpoint."""
    try:
        import boto3
        from botocore.config import Config
    except ImportError:
        sys.exit("boto3 is required: pip install boto3")

    account_id = os.environ.get("R2_ACCOUNT_ID")
    access_key = os.environ.get("R2_ACCESS_KEY_ID")
    secret_key = os.environ.get("R2_SECRET_ACCESS_KEY")
    if not all([account_id, access_key, secret_key]):
        sys.exit("set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY")

    endpoint = os.environ.get(
        "R2_ENDPOINT", f"https://{account_id}.r2.cloudflarestorage.com"
    )
    return boto3.client(
        "s3",
        endpoint_url=endpoint,
        aws_access_key_id=access_key,
        aws_secret_access_key=secret_key,
        region_name="auto",
        config=Config(signature_version="s3v4", retries={"max_attempts": 5, "mode": "standard"}),
    )


def object_exists_same_size(client, bucket: str, key: str, size: int) -> bool:
    """Return True if an object with the same size already exists at key."""
    from botocore.exceptions import ClientError

    try:
        head = client.head_object(Bucket=bucket, Key=key)
        return int(head.get("ContentLength", -1)) == size
    except ClientError as e:
        code = e.response.get("Error", {}).get("Code")
        if code in ("404", "NoSuchKey", "NotFound"):
            return False
        raise


def upload_one(client, bucket: str, entry: dict, prefix: str, overwrite: bool, dry_run: bool) -> tuple[str, str]:
    """Upload a single manifest entry. Returns (key, status)."""
    key = prefix + entry["key"]
    local_path = entry["local_path"]
    size = entry["size"]
    content_type = entry["content_type"]

    if not Path(local_path).is_file():
        return key, "MISSING_LOCAL"

    if not overwrite and not dry_run and object_exists_same_size(client, bucket, key, size):
        return key, "skip-exists"

    if dry_run:
        return key, f"DRY-RUN ({content_type}, {size:,}B)"

    client.upload_file(
        Filename=local_path,
        Bucket=bucket,
        Key=key,
        ExtraArgs={"ContentType": content_type},
    )
    return key, "uploaded"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--manifest", type=Path, default=DEFAULT_MANIFEST)
    ap.add_argument("--dry-run", action="store_true", help="list actions; no uploads")
    ap.add_argument("--overwrite", action="store_true", help="re-upload even if present")
    ap.add_argument("--concurrency", type=int, default=8)
    args = ap.parse_args(argv)

    entries = json.loads(args.manifest.read_text(encoding="utf-8"))
    bucket = os.environ.get("R2_BUCKET")
    if not bucket and not args.dry_run:
        sys.exit("set R2_BUCKET")
    prefix = os.environ.get("R2_KEY_PREFIX", "")

    # In dry-run with no creds we still want to show the plan without a client.
    client = None
    if not args.dry_run or all(
        os.environ.get(k) for k in ("R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY")
    ):
        client = make_client()

    counts: dict[str, int] = {}
    errors: list[tuple[str, str]] = []

    def record(key: str, status: str) -> None:
        bucket_label = status.split(" ")[0]
        counts[bucket_label] = counts.get(bucket_label, 0) + 1
        print(f"{status:<28} {key}")

    if args.dry_run and client is None:
        # Pure plan, no network.
        for e in entries:
            record(prefix + e["key"], f"DRY-RUN ({e['content_type']}, {e['size']:,}B)")
    else:
        with ThreadPoolExecutor(max_workers=args.concurrency) as pool:
            futs = {
                pool.submit(upload_one, client, bucket, e, prefix, args.overwrite, args.dry_run): e
                for e in entries
            }
            for fut in as_completed(futs):
                e = futs[fut]
                try:
                    key, status = fut.result()
                    record(key, status)
                except Exception as exc:  # noqa: BLE001
                    errors.append((prefix + e["key"], str(exc)))
                    print(f"{'ERROR':<28} {prefix + e['key']}: {exc}", file=sys.stderr)

    print("\nsummary:")
    for status, n in sorted(counts.items()):
        print(f"  {status}: {n}")
    if errors:
        print(f"  errors: {len(errors)}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
