#!/usr/bin/env bash
set -euo pipefail

mkdir -p public/demo

SRC=(-f lavfi -i "color=c=0x404040:s=1280x720:r=25:d=6" -f lavfi -i "color=c=white:s=128x72:r=25:d=6")
FILTER="[0][1]overlay=x='128+128*t':y=288"

ffmpeg -y "${SRC[@]}" -filter_complex "$FILTER" -c:v libvpx-vp9 -crf 30 -b:v 0 -g 25 -an public/demo/fixture.webm
ffmpeg -y "${SRC[@]}" -filter_complex "$FILTER" -c:v libx264 -pix_fmt yuv420p -g 25 -movflags +faststart -an public/demo/fixture.mp4
