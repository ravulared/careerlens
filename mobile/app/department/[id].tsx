/**
 * DEPARTMENT DETAIL SCREEN
 * 
 * Dynamic route for viewing detailed statistics of a specific department.
 * Shows department info, charts, year-by-year breakdown, and placement trends.
 * 
 * Route: /department/:id
 */

import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';

export default function DepartmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View>
      <Text>Department Detail Screen - ID: {id}</Text>
    </View>
  );
}

