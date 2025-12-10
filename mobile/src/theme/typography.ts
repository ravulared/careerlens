/**
 * TYPOGRAPHY THEME
 * 
 * Defines font sizes, weights, and styles used throughout the app.
 * Ensures consistent text styling.
 * 
 * Why in theme/: Typography system in one place.
 * Makes it easy to maintain consistent text styling.
 */

export const typography = {
  h1: { fontSize: 32, fontWeight: 'bold' as const },
  h2: { fontSize: 24, fontWeight: 'bold' as const },
  h3: { fontSize: 20, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: 'normal' as const },
  caption: { fontSize: 14, fontWeight: 'normal' as const },
};

