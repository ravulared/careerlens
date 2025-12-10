/**
 * ERROR COMPONENT
 * 
 * Displays error messages when something goes wrong (API failures, etc.).
 * Provides user-friendly error handling with retry options.
 * 
 * Why in components/common/: Error handling is needed everywhere.
 * Centralizing error UI ensures consistent error messaging.
 */

import { View, Text } from 'react-native';

export default function Error() {
  return (
    <View>
      <Text>Error Component - Coming Soon</Text>
    </View>
  );
}

