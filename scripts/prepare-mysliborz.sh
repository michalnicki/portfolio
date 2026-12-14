#!/usr/bin/env bash
set -euo pipefail
out=assets/media
if [[ -s "$out/mysliborz-from-62.mp4" && -s "$out/mysliborz-preview-62.mp4" && -s "$out/mysliborz-poster-62.webp" ]]; then exit 0; fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 -m pip install --quiet --disable-pip-version-check gdown
python3 -m gdown 1qZGYxlhKF8Tf8SqcQDm0cpzBTNpsy75r -O "$tmp/source.mp4"
echo "cd227535f983d9f2bac21c45d768342b655c003c88e776a8331a258066ec9a55  $tmp/source.mp4" | sha256sum -c -
ffmpeg -hide_banner -loglevel error -ss 62 -i "$tmp/source.mp4" -t 8.59 -vf 'scale=720:1280:flags=lanczos' -c:v libx264 -preset fast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart -y "$out/mysliborz-from-62.mp4"
ffmpeg -hide_banner -loglevel error -i "$out/mysliborz-from-62.mp4" -t 6 -vf 'scale=360:640:flags=lanczos,fps=24' -an -c:v libx264 -preset fast -crf 25 -pix_fmt yuv420p -movflags +faststart -y "$out/mysliborz-preview-62.mp4"
ffmpeg -hide_banner -loglevel error -i "$out/mysliborz-from-62.mp4" -frames:v 1 -vf 'scale=540:960:flags=lanczos' -quality 86 -y "$out/mysliborz-poster-62.webp"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/mysliborz-from-62.mp4"
