#!/usr/bin/env bash
# Convert every PNG/JPEG/WebP in imgs/ to AVIF, then point ```figure references in the docs
# (content/*/README.md, docs/, apps/) at the new file. The original is deleted only once its
# replacement exists and is smaller. Tools from PATH, else through nsp.
# Usage: scripts/optimize-media.sh [file...]   (no args: everything in imgs/)
set -euo pipefail
cd "$(dirname "$0")/.."

MAX=${MAX:-2400}   # longest side in px
QUALITY=${QUALITY:-65}   # avifenc -q (0-100)

if command -v magick >/dev/null && command -v avifenc >/dev/null; then t=(); else t=(nsp imagemagick libavif -c); fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
size() { stat -c %s "$1"; }

if (( $# )); then files=("$@"); else
	mapfile -t files < <(find imgs -maxdepth 1 -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' \) | sort)
fi
(( ${#files[@]} )) || { echo "nothing to convert"; exit 0; }

for src in "${files[@]}"; do
	out=${src%.*}.avif old=$(basename "$src") new=$(basename "$out")
	# replace an existing AVIF only via the size check below (a re-shot screenshot)
	"${t[@]}" magick -regard-warnings "$src" -auto-orient -strip -resize "${MAX}x${MAX}>" "$tmp/in.png"
	"${t[@]}" avifenc -q "$QUALITY" -s 4 -j all "$tmp/in.png" "$tmp/out.avif" >/dev/null
	if (( $(size "$tmp/out.avif") >= $(size "$src") )); then echo "keep $src: AVIF not smaller"; continue; fi
	mv "$tmp/out.avif" "$out"
	echo "$src $(( $(size "$src") / 1024 ))K -> $out $(( $(size "$out") / 1024 ))K"
	grep -rlF --include='*.md' -- "figure $old" content/*/README.md content/*/docs content/*/apps 2>/dev/null \
		| xargs -r sed -i "s/figure ${old//./\\.}/figure $new/g" || true
	rm "$src"
done
