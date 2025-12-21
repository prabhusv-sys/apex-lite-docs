#!/usr/bin/env bash
set -euo pipefail
source scripts/setup-env.sh

echo "Rolling back on ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}"

ssh "${DEPLOY_USER}@${DEPLOY_HOST}" bash -s <<'EOF_REMOTE'
set -euo pipefail
cd "${DEPLOY_PATH}"

if [[ ! -L "previous" ]]; then
  echo "No previous symlink found. Rollback impossible."
  exit 1
fi

PREV_TARGET="$(readlink previous || true)"
if [[ -z "${PREV_TARGET}" ]]; then
  echo "Previous symlink is empty. Rollback impossible."
  exit 1
fi

ln -sfn "${PREV_TARGET}" current

pm2 reload "${PM2_APP_API}" --update-env
pm2 reload "${PM2_APP_WEB}" --update-env
pm2 save

echo "Rollback complete: current -> ${PREV_TARGET}"
EOF_REMOTE
