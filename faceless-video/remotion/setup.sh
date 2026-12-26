#!/usr/bin/env bash
# Installs Remotion, Earshot (sound effects), the video-shotcraft skill and Remotion's own skills. Safe to run again.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
tools="$HOME/video-tools"
skills="$HOME/.claude/skills"
mkdir -p "$tools" "$skills"

# Fixed versions, read before use. To update: read the new version, then change the id.
get() { # name, repo, commit
  local d="$tools/$1"
  [ -d "$d/.git" ] || git init -q "$d"
  if [ "$(git -C "$d" rev-parse -q --verify HEAD || true)" != "$3" ]; then
    git -C "$d" fetch -q --depth 1 "https://github.com/$2" "$3"
    git -C "$d" checkout -q --detach FETCH_HEAD
  fi
}
get video-shotcraft Vincentwei1021/video-shotcraft ab34074c46f78e9bce3ea8455203d5c684f136eb
get remotion-skills remotion-dev/skills 2d814248b8204fd4ee081ec67a8d334f020a3b88
ln -sfn "$tools/video-shotcraft" "$skills/video-shotcraft"
ln -sfn "$tools/remotion-skills/skills/remotion-best-practices" "$skills/remotion-best-practices"

cd "$here"
command -v earshot >/dev/null || pip install -q "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot"
npm ci --no-audit --no-fund --silent
npx remotion versions >/dev/null
echo "Ready: Remotion in $here, video-shotcraft in $tools/video-shotcraft"
