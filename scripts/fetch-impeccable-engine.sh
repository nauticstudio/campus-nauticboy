#!/usr/bin/env bash
# Vendors the Impeccable detector engine into the project skill folder.
#
# The skill at .dsh/skills/impeccable is committed, but the ~18 MB Rust engine
# is not (it is platform-specific and gitignored). Each machine runs this once.
# The launcher picks it up from scripts/bin/<os>-<arch>/impeccable, so no
# network access or writes outside the repo are needed afterwards.
#
# Usage: ./scripts/fetch-impeccable-engine.sh [--force]
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILL="$ROOT/.dsh/skills/impeccable"
VERSION_FILE="$SKILL/scripts/VERSION"
CHECKSUMS="$SKILL/scripts/engine-checksums.txt"

[ -f "$VERSION_FILE" ] || { echo "error: $VERSION_FILE not found" >&2; exit 1; }
[ -f "$CHECKSUMS" ] || { echo "error: $CHECKSUMS not found" >&2; exit 1; }

version="$(tr -d '[:space:]' < "$VERSION_FILE")"
case "$(uname -s)" in
  Darwin) os=darwin ;;
  Linux) os=linux ;;
  MINGW*|MSYS*|CYGWIN*|Windows_NT) os=windows ;;
  *) echo "error: unsupported OS $(uname -s)" >&2; exit 1 ;;
esac
case "$(uname -m)" in
  arm64|aarch64) arch=arm64 ;;
  x86_64|amd64) arch=x64 ;;
  *) echo "error: unsupported arch $(uname -m)" >&2; exit 1 ;;
esac

asset="impeccable-$os-$arch"
[ "$os" = windows ] && asset="$asset.exe"
dest_dir="$SKILL/scripts/bin/$os-$arch"
dest="$dest_dir/impeccable"
[ "$os" = windows ] && dest="$dest.exe"

expected="$(awk -v a="$asset" '$2 == a { print $3 }' "$CHECKSUMS")"
[ -n "$expected" ] || { echo "error: no checksum for $asset in engine-checksums.txt" >&2; exit 1; }

hash_of() {
  if command -v shasum >/dev/null 2>&1; then shasum -a 256 "$1" | awk '{print $1}'
  elif command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | awk '{print $1}'
  else echo "error: no sha256 tool (shasum or sha256sum)" >&2; exit 1
  fi
}

if [ "${1:-}" != "--force" ] && [ -x "$dest" ] && [ "$(hash_of "$dest")" = "$expected" ]; then
  echo "engine $version already present and verified: $dest"
  exit 0
fi

url="https://github.com/pbakaus/impeccable/releases/download/engine-v$version/$asset"
tmp="$(mktemp "${TMPDIR:-/tmp}/impeccable-engine.XXXXXX")"
trap 'rm -f "$tmp"' EXIT

echo "downloading $asset $version ..."
curl -fsSL --retry 2 -o "$tmp" "$url"
actual="$(hash_of "$tmp")"
if [ "$actual" != "$expected" ]; then
  echo "error: checksum mismatch for $asset" >&2
  echo "  expected $expected" >&2
  echo "  actual   $actual" >&2
  exit 1
fi

mkdir -p "$dest_dir"
mv "$tmp" "$dest"
trap - EXIT
chmod +x "$dest"
echo "verified and installed: $dest"
