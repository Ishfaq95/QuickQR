module.exports = {
  dependencies: {
    // vision-camera-code-scanner uses legacy Vision Camera v2 frame-processor APIs
    // and does not compile against react-native-vision-camera v5. Keep installed for
    // JS types; use react-native-vision-camera-barcode-scanner when implementing scanning.
    'vision-camera-code-scanner': {
      platforms: {
        android: null,
        ios: null,
      },
    },
    // Optional peer of react-native-vision-camera v4 for frame processors.
    // Incompatible with RN 0.86 Hermes prefab; Reanimated uses react-native-worklets instead.
    'react-native-worklets-core': {
      platforms: {
        android: null,
        ios: null,
      },
    },
  },
};
