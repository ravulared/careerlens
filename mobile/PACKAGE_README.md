# Mobile App Package.json

This file defines dependencies and scripts for the React Native mobile app.

## Purpose

- Lists all npm packages needed (React Native, Expo, chart libraries, etc.)
- Defines scripts for running the app on different platforms
- Manages mobile app dependencies

## Why here

Node.js/npm requires this file to manage dependencies. This is where you declare what libraries your app uses.

## Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser
