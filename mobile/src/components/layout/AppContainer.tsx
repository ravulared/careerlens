/**
 * APP CONTAINER LAYOUT COMPONENT
 * 
 * Main container wrapper for app screens.
 * Provides consistent padding and layout structure.
 * 
 * Why in components/layout/: Layout components structure the app's
 * visual hierarchy and page structure.
 */

import { View, StyleSheet, ViewProps } from 'react-native';

interface AppContainerProps extends ViewProps {
  children: React.ReactNode;
}

export default function AppContainer({ children, style, ...props }: AppContainerProps) {
  return (
    <View style={[styles.container, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});

