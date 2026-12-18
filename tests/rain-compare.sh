#!/usr/bin/env bash
# Use the controlled recordings produced by the same gesture in each revision.
# Usage: bash tests/rain-compare.sh A.mp4 A1.mp4 output.mp4
set -euo pipefail
test "$#" -eq 3 || { echo 'Expected Phase A, Phase A.1, destination' >&2; exit 2; }
ffmpeg -hide_banner -loglevel error -y -i "$1" -i "$2" -filter_complex "
[0:v]scale=390:844:flags=lanczos,setsar=1,tpad=stop_mode=clone:stop_duration=12[a];
[1:v]scale=390:844:flags=lanczos,setsar=1[b];
[a][b]hstack=inputs=2:shortest=1,pad=780:896:0:52:color=0x061725,
drawtext=font='DejaVu Sans':text='PHASE A':fontcolor=0xF4DFBD:fontsize=20:x=195-tw/2:y=17,
drawtext=font='DejaVu Sans':text='PHASE A.1':fontcolor=0xF4DFBD:fontsize=20:x=585-tw/2:y=17,
drawtext=font='DejaVu Sans':text=' · end frame held':fontcolor=0xCECBCC:fontsize=12:x=249:y=20:enable='gte(t,14.434)'
" -threads 2 -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -movflags +faststart "$3"
