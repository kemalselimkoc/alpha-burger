#!/usr/bin/env bash
# HTML tasarımları PNG'ye çevirir (Edge headless). Kullanım: [DIR=klasör] bash render.sh [dosya-adı-öneki]
D="$(cd "$(dirname "$0")/../${DIR:-2026-12-sezon-finali}" && pwd)"
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
TMP="${TEMP:-/tmp}/alpha-render"; mkdir -p "$TMP"
for h in "$D"/${1}*.html; do
  n=$(basename "$h" .html); case "$n" in *story*) W=1080; H=1920;; *) W=1080; H=1350;; esac
  o="$TMP/$n.png"; rm -f "$o"
  for t in 1 2 3 4 5 6 7 8; do
    "$E" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --user-data-dir="$(cygpath -w "$TMP/p-$n-$t-$RANDOM")" --window-size=$W,$H --virtual-time-budget=10000 --screenshot="$(cygpath -w "$o")" "file:///$(cygpath -m "$h" | sed 's/ /%20/g')" >/dev/null 2>&1
    [ -f "$o" ] && break
  done
  [ -f "$o" ] && cp "$o" "$D/$n.png" && echo "ok $n ($t)" || echo "FAIL $n"
done
