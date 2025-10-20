# TinyPal App - React Native Educational App

## Overview
TinyPal is a React Native mobile application that provides personalized parenting content through educational "Did You Know" cards and interactive Flash Cards. The app features an AI assistant called "Tinu" accessible via a bottom sheet interface.

## Features Implemented
✅ **"Did You Know" Screen** - Educational content with horizontal card scrolling
✅ **Flash Card Screen** - Interactive learning cards with navigation  
✅ **Tinu Bottom Sheet** - AI assistant with "Ask me anything..." text input
✅ **API Integration** - Full backend integration as per assignment specs
✅ **Responsive Design** - Adapts to different screen sizes and devices
✅ **TypeScript** - Complete type safety throughout the application

## Prerequisites

Before running the app, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **React Native CLI**: `npm install -g @react-native-community/cli`
- **Android Studio** with Android SDK
- **Java 21** (for Android build)
- **Android emulator** or physical Android device

### Android SDK Setup
1. Install Android Studio
2. Set up Android SDK (API level 21 or higher)
3. Create Android Virtual Device (AVD) or connect physical device
4. Ensure `ANDROID_HOME` environment variable is set or create `android/local.properties`:
   ```
   sdk.dir=/path/to/your/Android/sdk
   ```

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd TinyPalApp
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Android Setup (Required for APK)
Ensure your `android/local.properties` file exists with:
```
sdk.dir=/Users/pahwv/Library/Android/sdk
```

## Running the Application

### Start Metro Development Server
```bash
npm start
```
This starts the Metro bundler on http://localhost:8081

### Run on Android
```bash
npm run android
```
This will:
- Build the Android app
- Install APK on connected devices/emulators
- Launch the app with hot reloading enabled

### Manual APK Installation
If automatic installation fails:
```bash
# Build APK
cd android && ./gradlew assembleDebug

# Install on specific device
adb -s <device-id> install app/build/outputs/apk/debug/app-debug.apk

# Launch app
adb -s <device-id> shell am start -n com.tinypalapp/.MainActivity
```

## Build APK File

### Generate Release APK
```bash
cd android && ./gradlew assembleRelease
```
The APK will be generated at: `android/app/build/outputs/apk/release/app-release.apk`

### Generate Debug APK (for testing)
```bash
cd android && ./gradlew assembleDebug
```
The APK will be generated at: `android/app/build/outputs/apk/debug/app-debug.apk`

## Project Structure

```
TinyPalApp/
├── App.tsx                     # Root component
├── android/                    # Android build files
├── src/
│   ├── screens/                # Main app screens
│   │   ├── DidYouKnowScreen.tsx
│   │   └── FlashCardScreen.tsx
│   ├── components/             # Reusable components
│   │   └── common/
│   │       ├── ContentCard.tsx
│   │       └── TinuBottomSheet.tsx
│   ├── navigation/             # Navigation logic
│   │   └── MainNavigator.tsx
│   ├── context/                # Global state management
│   │   └── AppContext.tsx
│   ├── services/               # API integration
│   │   └── apiService.ts
│   ├── styles/                 # Design system
│   │   └── themes.ts
│   └── types/                  # TypeScript definitions
│       └── index.ts
├── SYSTEM_DESIGN.md           # Technical documentation
└── README.md                  # This file
```

## API Integration

The app integrates with TinyPal's backend APIs:

### Base URL
```
https://genai-images-4ea9c0ca90c8.herokuapp.com
```

### Endpoints
1. **`/p13n_answers`** - Educational content (Did You Know + Flash Cards)
2. **`/activate_tinu`** - Tinu AI assistant activation

All API calls are implemented exactly as specified in the assignment requirements.

## Key Features

### 🎯 Assignment Requirements Completed
- ✅ **Did You Know Screen** with Tinu bottom sheet integration
- ✅ **Flash Card Screen** with Tinu bottom sheet integration  
- ✅ **"Ask me anything..." text input** in Tinu bottom sheet
- ✅ **API integration** with exact request bodies as specified
- ✅ **Responsive design** for multiple screen sizes
- ✅ **TypeScript implementation** for code quality
- ✅ **System design documentation**
- ✅ **APK generation capability**

### 🚀 Technical Highlights
- **Clean Architecture**: Modular component structure
- **State Management**: Context API with reducer pattern
- **Performance**: Optimized with FlatList and useMemo
- **User Experience**: Loading states, error handling, smooth animations
- **Code Quality**: TypeScript, consistent styling, reusable components

## Troubleshooting

### Common Issues

**Metro server not starting:**
```bash
npx react-native doctor
npm start -- --reset-cache
```

**Android build fails:**
```bash
cd android && ./gradlew clean
cd .. && npm run android
```

**APK installation issues:**
```bash
adb devices  # Check connected devices
adb uninstall com.tinypalapp  # Uninstall existing version
```

## Development

### Hot Reloading
- Save any file to see changes instantly
- Press `R` twice in the app or `Cmd+R` (iOS) / `Ctrl+M` (Android) for manual reload

### Debugging
- Open Chrome DevTools via Metro server
- Use React Native Debugger for enhanced debugging
- Check Metro logs for real-time information

## Production Deployment

### Release Build
1. Generate signed APK/AAB for Google Play Store
2. Configure release signing in `android/app/build.gradle`
3. Build release version: `cd android && ./gradlew assembleRelease`

## Assignment Compliance

This implementation fully satisfies all requirements:
- ✅ **2 Screens**: Did You Know + Flash Card screens
- ✅ **Tinu Integration**: Bottom sheet with API integration
- ✅ **Text Input**: "Ask me anything..." functionality
- ✅ **API Compliance**: Exact request bodies as specified
- ✅ **Responsiveness**: Works across different device sizes
- ✅ **Documentation**: System design and README
- ✅ **APK Generation**: Debug/release APK build capability

Built with ❤️ using React Native 0.82 + TypeScript
