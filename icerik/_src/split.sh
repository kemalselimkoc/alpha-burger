#!/usr/bin/env bash
# 3'lü parçalı gönderi: tam görseli (3240×1440) çizer, 3 parçaya böler, profil önizlemesi üretir.
# Kullanım: bash split.sh
set -e
cd "$(dirname "$0")"
D="$(cd ../2026-12-etkilesim && pwd)"
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
TMP="${TEMP:-/tmp}/alpha-render"; mkdir -p "$TMP"
shot() { # html png W H
  rm -f "$2"
  for t in 1 2 3 4 5 6 7 8; do
    "$E" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files --user-data-dir="$(cygpath -w "$TMP/p-split-$t-$RANDOM")" --window-size=$3,$4 --virtual-time-budget=10000 --screenshot="$(cygpath -w "$2")" "file:///$(cygpath -m "$1" | sed 's/ /%20/g')" >/dev/null 2>&1
    [ -f "$2" ] && return 0
  done
  echo "FAIL $1"; return 1
}
node gen-split.js >/dev/null
shot "$D/grid-alpha-tam.html" "$D/grid-alpha-tam.png" 3240 1440
powershell -NoProfile -Command "Add-Type -AssemblyName System.Drawing; \$s=[Drawing.Image]::FromFile('$(cygpath -w "$D/grid-alpha-tam.png")'); \$n=@('1-sol','2-orta','3-sag'); for(\$i=0;\$i -lt 3;\$i++){ \$b=New-Object Drawing.Bitmap 1080,1440; \$g=[Drawing.Graphics]::FromImage(\$b); \$g.DrawImage(\$s,(New-Object Drawing.Rectangle 0,0,1080,1440),(New-Object Drawing.Rectangle (\$i*1080),0,1080,1440),[Drawing.GraphicsUnit]::Pixel); \$b.Save('$(cygpath -w "$D")\\grid-alpha-'+\$n[\$i]+'.png',[Drawing.Imaging.ImageFormat]::Png); \$g.Dispose(); \$b.Dispose() }; \$s.Dispose()"
# profil önizlemesi: 3 parça ızgarada, aralarında Instagram'daki gibi ince boşluk
P="$TMP/grid-onizleme.html"; U="file:///$(cygpath -m "$D" | sed 's/ /%20/g')"
cat > "$P" <<EOF
<html><body style="margin:0;background:#fff;font-family:Segoe UI,Arial;width:1080px">
<div style="padding:28px 24px 18px;display:flex;align-items:center;gap:28px"><div style="width:150px;height:150px;border-radius:50%;background:#121412;color:#EF5B24;display:flex;align-items:center;justify-content:center;font:900 34px Arial">ALPHA</div>
<div><div style="font-size:34px;font-weight:600">alpha.burgerr</div><div style="font-size:26px;color:#555;margin-top:6px">Alpha Burger &amp; Makarna · Polatlı</div></div></div>
<div style="display:flex;justify-content:center;border-top:1px solid #ddd;padding:14px 0;font-size:30px">▦</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">
<img src="$U/grid-alpha-1-sol.png" style="width:100%;display:block"><img src="$U/grid-alpha-2-orta.png" style="width:100%;display:block"><img src="$U/grid-alpha-3-sag.png" style="width:100%;display:block">
<div style="aspect-ratio:3/4;background:#e7e7e7"></div><div style="aspect-ratio:3/4;background:#e7e7e7"></div><div style="aspect-ratio:3/4;background:#e7e7e7"></div>
</div></body></html>
EOF
shot "$P" "$D/grid-alpha-profil-onizleme.png" 1080 1060
echo "ok: grid-alpha-tam.png, grid-alpha-1-sol/2-orta/3-sag.png, grid-alpha-profil-onizleme.png"
