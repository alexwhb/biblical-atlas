#!/usr/bin/env bash
set -euo pipefail

# Builds Ecclesia Atlas and syncs dist/ to a remote static web root via rsync over SSH.
# Configure via environment variables or a local (gitignored) .env.deploy file:
#   DEPLOY_SSH_HOST=your-ssh-host
#   DEPLOY_REMOTE_DIR=/var/www/your-site
#   DEPLOY_PUBLIC_URL=https://your-site.example.com
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

if [ -f "${PROJECT_DIR}/.env.deploy" ]; then
  set -a
  # shellcheck disable=SC1091
  source "${PROJECT_DIR}/.env.deploy"
  set +a
fi

SSH_HOST="${DEPLOY_SSH_HOST:-}"
REMOTE_WWW="${DEPLOY_REMOTE_DIR:-}"
PUBLIC_URL="${DEPLOY_PUBLIC_URL:-}"

if [ -z "${SSH_HOST}" ] || [ -z "${REMOTE_WWW}" ]; then
  echo "Missing DEPLOY_SSH_HOST or DEPLOY_REMOTE_DIR (set env vars or create .env.deploy)." >&2
  exit 1
fi

cd "${PROJECT_DIR}"

if [ "${SKIP_BUILD:-0}" != "1" ]; then
  echo "Verifying data integrity and building Ecclesia Atlas..."
  bun scripts/verify-atlas.mjs
  bun run build
fi

echo "Syncing dist/ to ${SSH_HOST}:${REMOTE_WWW}..."
rsync -az --delete \
  "${PROJECT_DIR}/dist/" \
  "${SSH_HOST}:${REMOTE_WWW}/"

if [ -n "${PUBLIC_URL}" ]; then
  echo "Deployed cleanly -> ${PUBLIC_URL}"
else
  echo "Deployed cleanly to ${SSH_HOST}:${REMOTE_WWW}"
fi
