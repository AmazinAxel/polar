#!/usr/bin/env nix-shell
#!nix-shell -i bash -p libavif woff2 imagemagick
# Convert every PNG/JPEG/WebP under static/media to AVIF and every TTF/OTF under static/fonts
# to WOFF2, then point references in src/ and static/css/ at the new files.
# An original is deleted only once its replacement exists and is smaller.
# Usage: scripts/optimize-media.sh [file...]   (no args: everything)
set -euo pipefail
cd "$(dirname "$0")/.."

MAX=${MAX:-2400}    # longest image side in px
QUALITY=70   # avifenc -q (0-100)
refs=(src static/css)

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Rewrite references to $1 (path under static/) as $2: tries the longest path suffix that
# appears anywhere, so 'media/showcases/a/b.png' matches 'a/b.png' in config.ts
retarget() {
	local old=$1 new=$2 tail=$1 newtail=$2
	while :; do
		if grep -rlF -- "$tail" "${refs[@]}" >/dev/null 2>&1; then
			grep -rlF -- "$tail" "${refs[@]}" | while read -r f; do
				OLD="$tail" NEW="$newtail" bun -e '
					const f = process.argv[1], s = await Bun.file(f).text();
					await Bun.write(f, s.replaceAll(process.env.OLD, process.env.NEW));' "$f" </dev/null
			done
			return
		fi
		[[ $tail == */* ]] || { echo "  (no references to $old)"; return; }
		tail=${tail#*/}; newtail=${newtail#*/}
	done
}

size() { stat -c %s "$1"; }

image() {
	local src=$1 out=${1%.*}.avif in=$1
	[[ -e $out ]] && { echo "skip $src: $out exists"; return; }
	# resize (never upscale) and strip metadata/orientation into a lossless intermediate
	in=$tmp/in.png
	magick "$src" -auto-orient -strip -resize "${MAX}x${MAX}>" "$in"
	avifenc -q "$QUALITY" -s 4 -j all "$in" "$out" >/dev/null
	if (( $(size "$out") >= $(size "$src") )); then
		echo "keep $src: AVIF not smaller"; rm "$out"; return
	fi
	echo "$src $(size "$src") -> $out $(size "$out")"
	retarget "${src#static/}" "${out#static/}"
	rm "$src"
}

font() {
	local src=$1 out=${1%.*}.woff2
	[[ -e $out ]] && { echo "skip $src: $out exists"; return; }
	woff2_compress "$src" >/dev/null
	echo "$src $(size "$src") -> $out $(size "$out")"
	retarget "${src#static/}" "${out#static/}"
	# fix the @font-face format() next to the renamed url
	grep -rlF -- "$(basename "$out")" "${refs[@]}" | xargs -r sed -i -E \
		"/$(basename "$out" | sed 's/\./\\./g')/ s/format\('(truetype|opentype)'\)/format('woff2')/"
	rm "$src"
}

if (( $# )); then files=("$@"); else
	mapfile -t files < <(find static/media static/fonts -type f \
		\( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname '*.ttf' -o -iname '*.otf' \) | sort)
fi

for f in "${files[@]}"; do
	case ${f,,} in
		*.ttf|*.otf) font "$f" ;;
		*) image "$f" ;;
	esac
done
