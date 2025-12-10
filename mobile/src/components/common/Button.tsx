/**
 * BUTTON COMPONENT
 * 
 * Reusable button component with consistent styling across the app.
 * Ensures all buttons look and behave the same way.
 * 
 * Why in components/common/: Common UI components used everywhere.
 * Separating common components makes them easy to find and maintain.
 */

import { View, Text, TouchableOpacity } from 'react-native';

export default function Button() {
  return (
    <TouchableOpacity>
      <Text>Button Component - Coming Soon</Text>
    </TouchableOpacity>
  );
}

