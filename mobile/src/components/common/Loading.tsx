/**
 * LOADING COMPONENT
 * 
 * Shows loading spinner/indicator while data is being fetched.
 * Provides visual feedback to users during API calls.
 * 
 * Why in components/common/: Used across multiple screens during data loading.
 * Keeps loading UI consistent throughout the app.
 */

import { View, Text, ActivityIndicator } from 'react-native';

export default function Loading() {
  return (
    <View>
      <ActivityIndicator />
      <Text>Loading...</Text>
    </View>
  );
}

