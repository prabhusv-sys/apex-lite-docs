#!/usr/bin/env bash
set -euo pipefail

: "${PROD_BASE_URL?Need PROD_BASE_URL}"
TIMEOUT="${HEALTH_TIMEOUT_SECONDS:-30}"

wait_for() {
  local url="$1"
  local expect="${2:-200}"
  local deadline=$(( $(date +%s) + TIMEOUT ))

  echo "Waiting for ${url} (expect ${expect}) timeout=${TIMEOUT}s"
  while true; do
    code="$(curl -s -o /dev/null -w "%{http_code}" "${url}" || true)"
    if [[ "${code}" == "${expect}" ]]; then
      echo "OK ${url} -> ${code}"
      return 0
    fi
    if [[ $(date +%s) -ge ${deadline} ]]; then
      echo "FAIL ${url} -> ${code} (timeout)"
      return 1
    fi
    sleep 2
  done
}

# 1) wait_for_service
wait_for "${PROD_BASE_URL%/}/health" 200

# 2) api_functionality
wait_for "${PROD_BASE_URL%/}/api/v1/stats" 200

# 3) database_connectivity (adjust endpoint if different)
wait_for "${PROD_BASE_URL%/}/api/v1/entities?limit=1" 200

echo "All post-deploy checks passed ✅"
