/**
 * ROOT LAYOUT FILE
 * 
 * This is the root layout for Expo Router (file-based navigation).
 * Expo Router automatically creates routes based on files in the 'app' folder.
 * This file wraps all screens and provides global navigation structure.
 * 
 * Why here: Expo Router requires this file to set up the navigation structure
 */

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

