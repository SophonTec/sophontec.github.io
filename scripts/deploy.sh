#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch, which GitHub Pages serves.
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"
REMOTE="$(git remote get-url origin)"
FORMAT="$(git rev-parse --show-object-format 2>/dev/null || echo sha1)"
NAME="$(git config user.name 2>/dev/null || echo SophonTec)"
EMAIL="$(git config user.email 2>/dev/null || echo sophontec@gmail.com)"

echo "▸ Building"
npm run build

echo "▸ Staging dist"
TMP="$ROOT/.deploy-tmp"
rm -rf "$TMP"
mkdir -p "$TMP"
cp -R dist/. "$TMP/"
touch "$TMP/.nojekyll"

echo "▸ Publishing to gh-pages"
cd "$TMP"
git init -q -b gh-pages --object-format="$FORMAT"
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" \
  commit -q -m "Deploy site build $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git remote add origin "$REMOTE"
git push -f origin gh-pages
cd "$ROOT"
rm -rf "$TMP"

echo "▸ Done — https://sophontec.github.io/"
