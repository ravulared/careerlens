/**
 * SECTION LAYOUT COMPONENT
 * 
 * Section wrapper for grouping related content.
 * 
 * Why in components/layout/: Layout component for content organization.
 */

import { View, StyleSheet, ViewProps } from 'react-native';

interface SectionProps extends ViewProps {
  children: React.ReactNode;
  title?: string;
}

export default function Section({ children, title, style, ...props }: SectionProps) {
  return (
    <View style={[styles.section, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginVertical: 16,
  },
});

