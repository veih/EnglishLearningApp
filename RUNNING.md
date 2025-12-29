# Running the English Learning App

## Prerequisites

Before running the app, make sure you have:

- Node.js installed (v18 or higher)
- React Native CLI installed
- For Android:
  - Android Studio with Android SDK
  - An Android emulator or physical device
- For iOS:
  - Xcode (macOS only)
  - iOS Simulator or physical device

## Setup Instructions

1. Navigate to the project directory:
   ```
   cd EnglishLearningApp
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. For iOS only, install CocoaPods dependencies:
   ```
   cd ios && pod install && cd ..
   ```

## Running on Android

1. Make sure you have an Android emulator running or a physical device connected
2. Run the following command:
   ```
   npx react-native run-android
   ```

## Running on iOS

1. Make sure you have Xcode installed (macOS only)
2. Run the following command:
   ```
   npx react-native run-ios
   ```

## Development

To start the Metro bundler for development:
```
npx react-native start
```

You can then run the app on your device/emulator while the Metro server is running. The app will automatically reload when you make changes to the code (Fast Refresh).

## Troubleshooting

- If you encounter issues with the voice recognition not working, make sure you've granted microphone permissions to the app
- On Android, you might need to manually enable permissions in Settings > Apps > EnglishLearningApp > Permissions
- On iOS, check Settings > EnglishLearningApp > Microphone to ensure permissions are granted
- If the app crashes on startup, try cleaning the build:
  - For Android: `cd android && ./gradlew clean && cd ..`
  - For iOS: `cd ios && xcodebuild clean && cd ..`