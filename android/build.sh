#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_HOME:?Defina ANDROID_HOME}"; : "${JAVA_HOME:?Defina JAVA_HOME}"
BT="$ANDROID_HOME/build-tools/36.0.0"; PLATFORM="$ANDROID_HOME/platforms/android-36/android.jar"
export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p build/classes build/dex res/drawable
python3 - <<'PYICON'
from PIL import Image
im=Image.open('../assets/celine-logo.webp').convert('RGBA')
im.thumbnail((430,430),Image.Resampling.LANCZOS)
bg=Image.new('RGBA',(512,512),'#ffecf6')
bg.alpha_composite(im,((512-im.width)//2,(512-im.height)//2))
bg.convert('RGB').save('res/drawable/icon.png',optimize=True)
PYICON
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -I "$PLATFORM" --manifest AndroidManifest.xml --java build -o build/unsigned.apk build/res.zip
javac -source 8 -target 8 -classpath "$PLATFORM" -d build/classes $(find src build/br -name '*.java')
"$BT/d8" --lib "$PLATFORM" --min-api 24 --output build/dex $(find build/classes -name '*.class')
(cd build/dex && zip -q -u ../unsigned.apk classes.dex)
"$BT/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk
: "${CELINE_KEYSTORE:?Defina o caminho da chave privada}"; : "${CELINE_KEY_PASSWORD_FILE:?Arquivo privado da senha}"
"$BT/apksigner" sign --ks "$CELINE_KEYSTORE" --ks-key-alias celine --ks-pass "file:$CELINE_KEY_PASSWORD_FILE" --out CelineWorld.apk build/aligned.apk
"$BT/apksigner" verify --verbose --print-certs CelineWorld.apk
