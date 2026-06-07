#!/usr/bin/env python3
"""Upload assets from r2_manifest.json to an R2 bucket using wrangler.

Uses CLOUDFLARE_API_TOKEN auth (no S3 keys needed). Runs `wrangler r2 object
put` concurrently. This is the credential-light alternative to upload_r2.py
(which needs R2 S3 keys + boto3).

Env:
    CLOUDFLARE_API_TOKEN   required
    R2_BUCKET              target bucket (default: cca)
    JOBS                   concurrency (default: 8)
    MANIFEST              manifest path (default: scripts/port/r2_manifest.json)
"""
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed

BUCKET = os.environ.get("R2_BUCKET", "cca")
JOBS = int(os.environ.get("JOBS", "8"))
MANIFEST = os.environ.get("MANIFEST", "scripts/port/r2_manifest.json")

if not os.environ.get("CLOUDFLARE_API_TOKEN"):
    sys.exit("error: CLOUDFLARE_API_TOKEN not set")

entries = json.load(open(MANIFEST))
total = len(entries)


def put(e):
    key = e["key"]
    path = e["local_path"]
    ct = e.get("content_type") or "application/octet-stream"
    cmd = [
        "bunx", "wrangler", "r2", "object", "put", f"{BUCKET}/{key}",
        f"--file={path}", f"--content-type={ct}", "--remote",
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    msg = ""
    if r.returncode:
        tail = (r.stderr or r.stdout).strip().splitlines()
        msg = tail[-1] if tail else "unknown error"
    return key, r.returncode, msg


ok = err = 0
fails = []
with ThreadPoolExecutor(max_workers=JOBS) as ex:
    futs = {ex.submit(put, e): e for e in entries}
    for i, f in enumerate(as_completed(futs), 1):
        key, rc, msg = f.result()
        if rc == 0:
            ok += 1
        else:
            err += 1
            fails.append((key, msg))
        if i % 25 == 0 or i == total:
            print(f"[{i}/{total}] ok={ok} err={err}", flush=True)

print(f"DONE bucket={BUCKET} ok={ok} err={err}")
for k, m in fails[:30]:
    print("FAIL", k, "::", m)
