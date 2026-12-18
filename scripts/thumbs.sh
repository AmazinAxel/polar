#!/usr/bin/env bash
# Small AVIF copies of the background images (hero banners, showcases) under static/media/sm/,
# same relative path. Scenes are blurred and tiles darkened, so full-size sources are wasted
# bandwidth there; the full image is only fetched where it is shown sharp.
# Needs avifenc (libavif) and magick (imagemagick). Rebuilds a thumb only when its source is newer.
# Usage: scripts/thumbs.sh
set -euo pipefail
# Pull the tools in when they are not on PATH
command -v magick >/dev/null && command -v avifenc >/dev/null || exec nsp imagemagick libavif -c bash "$0" "$@"
cd "$(dirname "$0")/../static/media"

WIDTH=720    # px, never upscaled
QUALITY=50   # avifenc -q (0-100)

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

find herobanners showcases -type f \( -name '*.avif' -o -name '*.webp' -o -name '*.png' -o -name '*.jpg' \) | while read -r src; do
	out=sm/${src%.*}.avif
	[[ -e $out && $out -nt $src ]] && continue
	mkdir -p "$(dirname "$out")"
	magick "$src" -auto-orient -resize "${WIDTH}x>" -strip "$tmp/in.png"
	avifenc -q "$QUALITY" -s 4 "$tmp/in.png" "$out" >/dev/null
	echo "$out $(stat -c %s "$src") -> $(stat -c %s "$out")"
done

# Aspect ratios (width / height) of the showcase images, so the project carousel sizes slides before they load
find showcases -type f \( -name '*.avif' -o -name '*.webp' -o -name '*.png' -o -name '*.jpg' \) -print0 | sort -z |
	xargs -0 magick identify -format '%d/%f %w %h\n' |
	awk 'BEGIN{print "{"} {p=$1; sub(/^showcases\//,"",p); printf "%s\t\"%s\": %.4f", (NR>1?",\n":""), p, $2/$3} END{print "\n}"}' > ../../src/lib/aspects.json
