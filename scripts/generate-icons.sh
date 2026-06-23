#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCE_ICON="${ROOT_DIR}/assets/icon-source.png"
SQUARE_ICON="${ROOT_DIR}/assets/icon-square.png"
# Zoom in after cropping to remove inner white margins from rounded artwork.
ICON_ZOOM="${ICON_ZOOM:-1.12}"

if [[ ! -f "${SOURCE_ICON}" ]]; then
  echo "Missing source icon: ${SOURCE_ICON}" >&2
  exit 1
fi

ANDROID_RES="${ROOT_DIR}/android/app/src/main/res"
IOS_ICONSET="${ROOT_DIR}/ios/QuickQR/Images.xcassets/AppIcon.appiconset"

prepare_square_icon() {
  local width height crop_size

  width="$(sips -g pixelWidth "${SOURCE_ICON}" | awk '/pixelWidth/ { print $2 }')"
  height="$(sips -g pixelHeight "${SOURCE_ICON}" | awk '/pixelHeight/ { print $2 }')"

  if [[ "${width}" -eq "${height}" ]]; then
    cp "${SOURCE_ICON}" "${SQUARE_ICON}"
    return
  fi

  if [[ "${width}" -gt "${height}" ]]; then
    crop_size="${height}"
  else
    crop_size="${width}"
  fi

  sips -c "${crop_size}" "${crop_size}" "${SOURCE_ICON}" --out "${SQUARE_ICON}" >/dev/null
  echo "Center-cropped ${width}x${height} source to ${crop_size}x${crop_size}"
}

fill_icon_canvas() {
  local size zoomed_size

  size="$(sips -g pixelWidth "${SQUARE_ICON}" | awk '/pixelWidth/ { print $2 }')"
  zoomed_size="$(python3 - <<PY
import math
print(math.ceil(${size} * float("${ICON_ZOOM}")))
PY
)"

  sips -z "${zoomed_size}" "${zoomed_size}" "${SQUARE_ICON}" --out "${SQUARE_ICON}.zoomed.png" >/dev/null
  sips -c "${size}" "${size}" "${SQUARE_ICON}.zoomed.png" --out "${SQUARE_ICON}" >/dev/null
  rm -f "${SQUARE_ICON}.zoomed.png"
  echo "Applied ${ICON_ZOOM}x zoom to remove edge padding"
}

generate_android_icon() {
  local folder="$1"
  local size="$2"
  local target_dir="${ANDROID_RES}/${folder}"

  mkdir -p "${target_dir}"
  sips -z "${size}" "${size}" "${SQUARE_ICON}" --out "${target_dir}/ic_launcher.png" >/dev/null
  cp "${target_dir}/ic_launcher.png" "${target_dir}/ic_launcher_round.png"
}

generate_ios_icon() {
  local filename="$1"
  local size="$2"

  sips -z "${size}" "${size}" "${SQUARE_ICON}" --out "${IOS_ICONSET}/${filename}" >/dev/null
}

prepare_square_icon
fill_icon_canvas

generate_android_icon mipmap-mdpi 48
generate_android_icon mipmap-hdpi 72
generate_android_icon mipmap-xhdpi 96
generate_android_icon mipmap-xxhdpi 144
generate_android_icon mipmap-xxxhdpi 192

mkdir -p "${IOS_ICONSET}"

generate_ios_icon Icon-40.png 40
generate_ios_icon Icon-58.png 58
generate_ios_icon Icon-60.png 60
generate_ios_icon Icon-80.png 80
generate_ios_icon Icon-87.png 87
generate_ios_icon Icon-120.png 120
generate_ios_icon Icon-180.png 180
generate_ios_icon Icon-1024.png 1024

cat > "${IOS_ICONSET}/Contents.json" <<'EOF'
{
  "images": [
    { "filename": "Icon-40.png", "idiom": "iphone", "scale": "2x", "size": "20x20" },
    { "filename": "Icon-60.png", "idiom": "iphone", "scale": "3x", "size": "20x20" },
    { "filename": "Icon-58.png", "idiom": "iphone", "scale": "2x", "size": "29x29" },
    { "filename": "Icon-87.png", "idiom": "iphone", "scale": "3x", "size": "29x29" },
    { "filename": "Icon-80.png", "idiom": "iphone", "scale": "2x", "size": "40x40" },
    { "filename": "Icon-120.png", "idiom": "iphone", "scale": "2x", "size": "60x60" },
    { "filename": "Icon-180.png", "idiom": "iphone", "scale": "3x", "size": "60x60" },
    { "filename": "Icon-1024.png", "idiom": "ios-marketing", "scale": "1x", "size": "1024x1024" }
  ],
  "info": { "author": "xcode", "version": 1 }
}
EOF

echo "Generated Android and iOS app icons from ${SQUARE_ICON}"
