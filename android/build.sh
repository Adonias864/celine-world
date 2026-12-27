#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_HOME:?Defina ANDROID_HOME}"; : "${JAVA_HOME:?Defina JAVA_HOME}"
: "${CELINE_KEYSTORE:?Chave privada original}"; : "${CELINE_KEY_PASSWORD_FILE:?Arquivo privado da senha}"
BT="$ANDROID_HOME/build-tools/36.0.0"
export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p res/drawable
python3 - <<'PYICON'
from PIL import Image
im=Image.open('../assets/celine-logo.webp').convert('RGBA')
im.thumbnail((430,430),Image.Resampling.LANCZOS)
bg=Image.new('RGBA',(512,512),'#ffecf6')
bg.alpha_composite(im,((512-im.width)//2,(512-im.height)//2))
bg.convert('RGB').save('res/drawable/icon.png',optimize=True)
PYICON
"${GRADLE_BIN:-gradle}" --no-daemon --console=plain -Pandroid.builder.sdkDownload=false assembleRelease "$@"
mkdir -p build/signed
"$BT/zipalign" -f -p 4 build/outputs/apk/release/*-release-unsigned.apk build/signed/aligned.apk
"$BT/apksigner" sign --ks "$CELINE_KEYSTORE" --ks-key-alias celine --ks-pass "file:$CELINE_KEY_PASSWORD_FILE" --out CelineWorld.apk build/signed/aligned.apk
"$BT/apksigner" verify --verbose --print-certs CelineWorld.apk
