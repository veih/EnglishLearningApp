# English Learning App

This is a React Native application designed to help users learn English through voice commands and receive real-time corrections for their pronunciation and grammar.

## Features

- **Voice Recognition**: Speak English phrases and get them recognized in real-time
- **Grammar Correction**: Get instant feedback on common grammar mistakes
- **Pronunciation Practice**: Listen to correct pronunciation of common English phrases
- **Practice History**: Track your progress with a history of your spoken phrases
- **Interactive Learning**: Practice with common English phrases and get corrections

## How It Works

1. **Practice Phrases**: Listen to common English phrases by tapping on them
2. **Record Your Voice**: Press the record button and speak the phrase
3. **Get Corrections**: The app will analyze your speech and provide corrections if needed
4. **Track Progress**: View your practice history to see your improvement over time

## Installation

1. Clone the repository
2. Navigate to the project directory: `cd EnglishLearningApp`
3. Install dependencies: `npm install`
4. For iOS, run: `npx pod-install`
5. Run the app:
   - For Android: `npx react-native run-android`
   - For iOS: `npx react-native run-ios`

## Permissions

The app requires microphone access to recognize speech. On first launch, you'll be prompted to grant microphone permissions.

## Technologies Used

- React Native
- @react-native-voice/voice (for speech recognition)
- react-native-tts (for text-to-speech)

## Supported Platforms

- Android
- iOS

## Common Grammar Corrections

The app checks for common grammar mistakes such as:
- Subject-verb agreement (e.g., "I is" → "I am")
- Pronoun-verb agreement (e.g., "he are" → "he is")
- Double negatives (e.g., "can't no" → "can't")
- Common vocabulary errors (e.g., "very much good" → "very good")

## Future Enhancements

- Advanced grammar checking with more sophisticated NLP
- Pronunciation scoring
- Personalized learning paths
- Conversation simulation
- Vocabulary building exercises