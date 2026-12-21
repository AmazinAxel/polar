#!/usr/bin/env bash
# Small AVIF copies of images only ever shown blurred or darkened (scene and tile backgrounds): full-size
# sources are wasted bandwidth there, the full image is only fetched where it is shown sharp.
#   static/media/{herobanners,showcases}/<path> -> static/media/sm/<path>.avif   (amazinaxel.com)
#   borealis/imgs/<scene>.avif -> borealis/imgs/sm/<scene>.avif                  (borealis landing page)
# Rebuilds a thumb only when its source is newer. Also writes src/lib/aspects.json.
# Usage: scripts/thumbs.sh
set -euo pipefail
command -v magick >/dev/null && command -v avifenc >/dev/null || exec nsp imagemagick libavif -c bash "$0" "$@"
cd "$(dirname "$0")/.."

WIDTH=720    # px, never upscaled
QUALITY=50   # avifenc -q (0-100)
SCENES=(hero full-productivity full-security full-m)   # borealis/src/routes/+page.svelte backgrounds

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

thumb() {
	local src=$1 out=$2
	[[ -e $out && $out -nt $src ]] && return
	mkdir -p "$(dirname "$out")"
	magick "$src" -auto-orient -resize "${WIDTH}x>" -strip "$tmp/in.png"
	avifenc -q "$QUALITY" -s 4 "$tmp/in.png" "$out" >/dev/null
	echo "$out $(stat -c %s "$src") -> $(stat -c %s "$out")"
}

images() { find "$@" -type f \( -name '*.avif' -o -name '*.webp' -o -name '*.png' -o -name '*.jpg' \); }

images static/media/herobanners static/media/showcases | while read -r src; do
	out=${src#static/media/}
	thumb "$src" "static/media/sm/${out%.*}.avif"
done
for s in "${SCENES[@]}"; do thumb "borealis/imgs/$s.avif" "borealis/imgs/sm/$s.avif"; done

# Aspect ratios (width / height) of the showcase images, so the project carousel sizes slides before they load
(cd static/media && find showcases -type f \( -name '*.avif' -o -name '*.webp' -o -name '*.png' -o -name '*.jpg' \) -print0 | sort -z | xargs -0 magick identify -format '%d/%f %w %h\n') |
	awk 'BEGIN{print "{"} {p=$1; sub(/^showcases\//,"",p); printf "%s\t\"%s\": %.4f", (NR>1?",\n":""), p, $2/$3} END{print "\n}"}' > src/lib/aspects.json
