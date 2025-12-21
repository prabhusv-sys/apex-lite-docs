#!/usr/bin/env bash
set -euo pipefail

rm -rf dist_bundle
mkdir -p dist_bundle/root

# Expect build outputs exist
# Adjust these if your build directories differ
mkdir -p dist_bundle/root/api dist_bundle/root/web

cp -R apps/api/dist dist_bundle/root/api/dist
cp -R apps/web/dist dist_bundle/root/web/dist

# Optionally include runtime configs/templates (safe files only)
# cp apps/api/package.json dist_bundle/root/api/

mkdir -p dist_bundle
tar -czf dist_bundle/apex-lite-dist.tgz -C dist_bundle/root .

echo "Created dist_bundle/apex-lite-dist.tgz"
