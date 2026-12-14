#!/usr/bin/env bash
set -euo pipefail
tmp=$(mktemp --suffix=.jpg)
trap 'rm -f "$tmp"' EXIT
cat media-source/portrait-8115/*.part > "$tmp"
for pair in '1440 mobile' '2560 base' '3840 4k'; do
  read -r width label <<< "$pair"
  target="assets/media/story-portrait-8115"
  if [[ "$label" != base ]]; then target="$target-$label"; fi
  ffmpeg -v error -y -i "$tmp" -vf "scale=$width:-2:flags=lanczos" -frames:v 1 -c:v libwebp -quality 88 -compression_level 6 -map_metadata -1 "$target.webp"
  test -s "$target.webp"
done
