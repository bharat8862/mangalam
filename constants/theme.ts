import { Platform } from 'react-native';

const tintColorLight = '#00F0FF'; // Neon Cyan
const tintColorDark = '#00F0FF';

export const Colors = {
  light: {
    text: '#FFFFFF',
    background: '#0B0D17',
    tint: tintColorLight,
    icon: '#7F8498',
    tabIconDefault: '#7F8498',
    tabIconSelected: tintColorLight,
    card: '#1A1C29',
    accent: '#FF0055', // Neon Pink
    border: '#2A2C3D',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0B0D17',
    tint: tintColorDark,
    icon: '#7F8498',
    tabIconDefault: '#7F8498',
    tabIconSelected: tintColorDark,
    card: '#1A1C29',
    accent: '#FF0055', 
    border: '#2A2C3D',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
