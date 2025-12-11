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
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="explore" options={{ title: 'Explore' }} />
      <Stack.Screen name="predictions" options={{ title: 'Predictions' }} />
      <Stack.Screen name="department/[id]" options={{ title: 'Department' }} />
      <Stack.Screen name="compare" options={{ title: 'Compare' }} />
    </Stack>
  );
}

