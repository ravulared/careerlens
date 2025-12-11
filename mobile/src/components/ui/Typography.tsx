/**
 * TYPOGRAPHY UI COMPONENT
 * 
 * Typography components for consistent text styling.
 * Part of the UI component library.
 * 
 * Why in components/ui/: Basic UI elements for text display.
 */

import { Text, StyleSheet, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption';
}

export default function Typography({ variant = 'body', style, ...props }: TypographyProps) {
  return <Text style={[styles[variant], style]} {...props} />;
}

const styles = StyleSheet.create({
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16 },
  caption: { fontSize: 14 },
});

