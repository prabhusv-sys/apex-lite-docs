#!/usr/bin/env bash
set -euo pipefail

# Required (in CI as env vars)
: "${DEPLOY_HOST?Need DEPLOY_HOST}"
: "${DEPLOY_USER?Need DEPLOY_USER}"
: "${DEPLOY_PATH?Need DEPLOY_PATH}"
: "${PM2_APP_API?Need PM2_APP_API}"
: "${PM2_APP_WEB?Need PM2_APP_WEB}"

export RELEASE_ID="${RELEASE_ID:-$(date -u +%Y%m%dT%H%M%SZ)-${GITHUB_SHA:-manual}}"
export RELEASES_DIR="${DEPLOY_PATH%/}/releases"
export STATE_DIR="${DEPLOY_PATH%/}/state"
export REMOTE_RELEASE_DIR="${RELEASES_DIR}/${RELEASE_ID}"
