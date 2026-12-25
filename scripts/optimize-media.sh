#!/usr/bin/env bash
# Converts every PNG/JPEG/WebP image to AVIF and every TTF/OTF font to WOFF2, then points references at
# the new files. An original is deleted only once its replacement exists and is smaller.
# Then takes the metadata (GPS position, camera, date) out of every image and video, and fails if any is left.
#   images: static/media (amazinaxel.com), borealis/imgs (docs screenshots, ![alt](name) in borealis/content)
#   videos: static/media, borealis/imgs, borealis/static
#   fonts:  cabin/fonts, src/lib/fonts, borealis/src/lib/fonts
# Usage: scripts/optimize-media.sh [file...]   (no args: everything)
set -euo pipefail
command -v magick >/dev/null && command -v avifenc >/dev/null && command -v woff2_compress >/dev/null &&
	command -v exiftool >/dev/null && command -v ffmpeg >/dev/null ||
	exec nsp imagemagick libavif woff2 exiftool ffmpeg -c bash "$0" "$@"
cd "$(dirname "$0")/.."

MAX=${MAX:-2400}           # longest image side in px
QUALITY=${QUALITY:-70}     # avifenc -q (0-100)
refs=(src cabin borealis/src borealis/content)

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Rewrite references to $1 as $2: tries the longest path suffix that appears anywhere, so
# 'static/media/showcases/a/b.png' matches 'a/b.png' in config.ts and 'borealis/imgs/x.png' matches '](x.png'
retarget() {
	local old=$1 tail=$1 newtail=$2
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
	local src=$1 out=${1%.*}.avif
	[[ -e $out ]] && { echo "skip $src: $out exists"; return; }
	# resize (never upscale) and strip metadata/orientation into a lossless intermediate
	magick -regard-warnings "$src" -auto-orient -strip -resize "${MAX}x${MAX}>" "$tmp/in.png"
	avifenc -q "$QUALITY" -s 4 -j all "$tmp/in.png" "$out" >/dev/null
	if (( $(size "$out") >= $(size "$src") )); then
		echo "keep $src: AVIF not smaller"; rm "$out"; return
	fi
	echo "$src $(size "$src") -> $out $(size "$out")"
	retarget "$src" "$out"
	rm "$src"
}

font() {
	local src=$1 out=${1%.*}.woff2
	[[ -e $out ]] && { echo "skip $src: $out exists"; return; }
	woff2_compress "$src" >/dev/null
	echo "$src $(size "$src") -> $out $(size "$out")"
	retarget "$src" "$out"
	# fix the @font-face format() next to the renamed url
	grep -rlF -- "$(basename "$out")" "${refs[@]}" | xargs -r sed -i -E \
		"/$(basename "$out" | sed 's/\./\\./g')/ s/format\('(truetype|opentype)'\)/format('woff2')/"
	rm "$src"
}

# In place, the picture itself untouched: orientation and color profile stay
strip_image() { exiftool -q -q -overwrite_original -all= --icc_profile:all -tagsfromfile @ -orientation "$1"; }

# Copies the video and sound tracks only: phones and cameras put GPS in tracks of their own too
strip_video() {
	local out="$tmp/video.${1##*.}"
	ffmpeg -v error -y -i "$1" -map 0:V -map '0:a?' -map_metadata -1 -map_metadata:s -1 -map_chapters -1 \
		-fflags +bitexact -c copy -movflags +faststart "$out" </dev/null
	cat "$out" > "$1"
}

clean() {
	local f=$1
	bun cabin/media.js "$f" 2>/dev/null && return
	case ${f,,} in
		*.mp4|*.mov|*.m4v|*.webm|*.mkv) strip_video "$f" ;;
		*) strip_image "$f" ;;
	esac
	echo "$f: metadata removed"
}

if (( $# )); then files=("$@"); else
	mapfile -t files < <(find static/media borealis/imgs cabin/fonts src/lib/fonts borealis/src/lib/fonts -type f \
		\( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname '*.ttf' -o -iname '*.otf' \) | sort)
fi

for f in "${files[@]}"; do
	case ${f,,} in
		*.ttf|*.otf) font "$f" ;;
		*.png|*.jpg|*.jpeg|*.webp) image "$f" ;;
	esac
done

find static src borealis/imgs borealis/static borealis/src -type f \
	\( -iname '*.avif' -o -iname '*.gif' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \
	-o -iname '*.mp4' -o -iname '*.mov' -o -iname '*.m4v' -o -iname '*.webm' -o -iname '*.mkv' \) |
	while read -r f; do clean "$f"; done
bun cabin/media.js # everything again, as the build does
