/**
 * TAB NAVIGATION LAYOUT
 * 
 * This file sets up the bottom tab navigation for the app.
 * Tabs allow users to switch between main sections: Home, Explore, Predictions
 * 
 * Why here: Expo Router uses this to configure tab navigation structure
 */

import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="predictions" options={{ title: 'Predictions' }} />
    </Tabs>
  );
}

