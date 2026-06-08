#!/usr/bin/env bash
#
# push-secrets.sh — push the app's runtime secrets from a dotenv file into the
# Cloudflare Worker named in wrangler.jsonc.
#
# Prereqs:
#   1. `bunx wrangler login`  (or set CLOUDFLARE_API_TOKEN)
#   2. the Worker must exist — run `bunx wrangler deploy` once first, otherwise
#      `wrangler secret put` will prompt to create it.
#
# Usage:
#   scripts/deploy/push-secrets.sh [path-to-env]   # default: .env
#
# Only the keys listed in KEYS are pushed. Values are never printed.
set -euo pipefail

ENV_FILE="${1:-.env}"
[ -f "$ENV_FILE" ] || { echo "error: $ENV_FILE not found" >&2; exit 1; }

# ORIGIN is NOT a secret — it's a plaintext var in wrangler.jsonc.
KEYS=(DATABASE_URL BETTER_AUTH_SECRET GOOGLE_CLIENT_ID GOOGLE_CLIENT_SECRET)

for key in "${KEYS[@]}"; do
	line="$(grep -E "^${key}=" "$ENV_FILE" | head -1 || true)"
	val="${line#*=}"
	# strip optional surrounding quotes
	val="${val%\"}"; val="${val#\"}"
	val="${val%\'}"; val="${val#\'}"
	if [ -z "$val" ]; then
		echo "skip  $key (empty in $ENV_FILE)"
		continue
	fi
	printf '%s' "$val" | bunx wrangler secret put "$key"
	echo "set   $key"
done

echo "done. verify with: bunx wrangler secret list"
