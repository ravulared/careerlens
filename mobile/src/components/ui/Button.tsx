/**
 * BUTTON UI COMPONENT
 * 
 * Reusable button component with consistent styling.
 * Part of the UI component library.
 * 
 * Why in components/ui/: UI components are basic, reusable elements
 * that don't contain business logic. Separating UI from business components.
 */

import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

export default function Button({ title, onPress, variant = 'primary' }: ButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#007AFF',
  },
  text: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
});

