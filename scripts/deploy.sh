#!/usr/bin/env bash
set -euo pipefail
source scripts/setup-env.sh

TARBALL="dist_bundle/apex-lite-dist.tgz"
if [[ ! -f "$TARBALL" ]]; then
  echo "Missing artifact: $TARBALL"
  exit 1
fi

echo "Deploying release ${RELEASE_ID} to ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}"

# 1) Create release dir and upload tarball
ssh "${DEPLOY_USER}@${DEPLOY_HOST}" bash -s <<EOF_REMOTE
set -euo pipefail
mkdir -p "${RELEASES_DIR}" "${STATE_DIR}"
mkdir -p "${REMOTE_RELEASE_DIR}"
EOF_REMOTE

scp "$TARBALL" "${DEPLOY_USER}@${DEPLOY_HOST}:${REMOTE_RELEASE_DIR}/apex-lite-dist.tgz"

# 2) Extract, switch symlinks, update PM2 to point to new release
ssh "${DEPLOY_USER}@${DEPLOY_HOST}" bash -s <<'EOF_REMOTE'
set -euo pipefail

# Extract release
cd "${REMOTE_RELEASE_DIR}"
tar -xzf apex-lite-dist.tgz
rm -f apex-lite-dist.tgz

cd "${DEPLOY_PATH}"

# Track previous current
if [[ -L "current" ]]; then
  PREV_TARGET="$(readlink current || true)"
  if [[ -n "${PREV_TARGET}" ]]; then
    ln -sfn "${PREV_TARGET}" previous
  fi
fi

# Switch to new release
ln -sfn "${REMOTE_RELEASE_DIR}" current

# Update PM2 ecosystem to point to new release directories
pm2 delete "${PM2_APP_API}" || true
pm2 delete "${PM2_APP_WEB}" || true

# Start from new release locations
cd "${DEPLOY_PATH}/current"
pm2 start --name "${PM2_APP_API}" --cwd "${DEPLOY_PATH}/current/api" "npm run start"
pm2 start --name "${PM2_APP_WEB}" --cwd "${DEPLOY_PATH}/current/web" "npm run preview -- --host 0.0.0.0"

pm2 save

# Persist release info
echo "${REMOTE_RELEASE_DIR}" > "${STATE_DIR}/last_release.txt"

echo "Deploy complete: PM2 apps now running from ${REMOTE_RELEASE_DIR}"
EOF_REMOTE
