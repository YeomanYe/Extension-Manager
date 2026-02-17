import '@emotion/react';

export const theme = {
  colors: {
    // Background Colors
    bg: {
      primary: '#0a0a0f',
      secondary: '#12121a',
      tertiary: '#1a1a25',
      glass: 'rgba(18, 18, 26, 0.8)',
      gradient: 'linear-gradient(180deg, rgba(18, 18, 26, 1) 0%, rgba(10, 10, 15, 1) 100%)',
      card: 'linear-gradient(135deg, rgba(26, 26, 37, 0.8) 0%, rgba(18, 18, 26, 0.9) 100%)',
    },
    // Border Colors
    border: {
      default: 'rgba(0, 255, 200, 0.12)',
      hover: 'rgba(0, 255, 200, 0.35)',
      glow: 'rgba(0, 255, 200, 0.2)',
    },
    // Accent Colors
    accent: {
      primary: '#00ffc8',
      secondary: '#00d4ff',
      success: '#00ff88',
      warning: '#ffaa00',
      danger: '#ff4757',
      purple: '#a855f7',
    },
    // Text Colors
    text: {
      primary: '#f0f0f5',
      secondary: '#8888a0',
      muted: '#5a5a6e',
    },
    // Glow Effects
    glow: {
      primary: '0 0 30px rgba(0, 255, 200, 0.25)',
      secondary: '0 0 20px rgba(0, 212, 255, 0.25)',
      card: '0 4px 24px rgba(0, 0, 0, 0.4)',
      accent: '0 0 40px rgba(0, 255, 200, 0.15)',
    },
  },
  fonts: {
    mono: "'JetBrains Mono', monospace",
    display: "'Orbitron', sans-serif",
  },
  fontSizes: {
    xs: '10px',
    sm: '12px',
    md: '14px',
    lg: '16px',
    xl: '18px',
    '2xl': '24px',
    '3xl': '32px',
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '32px',
  },
  borderRadius: {
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '10px',
    '2xl': '12px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
    md: '0 4px 12px rgba(0, 0, 0, 0.35)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.4)',
    glow: '0 0 20px rgba(0, 255, 200, 0.2)',
  },
  transitions: {
    fast: '0.15s ease',
    normal: '0.25s ease',
    slow: '0.4s ease',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
} as const;

export type Theme = typeof theme;

// Extend @emotion/react's theme
declare module '@emotion/react' {
  export interface Theme {
    colors: typeof theme.colors;
    fonts: typeof theme.fonts;
    fontSizes: typeof theme.fontSizes;
    fontWeights: typeof theme.fontWeights;
    spacing: typeof theme.spacing;
    borderRadius: typeof theme.borderRadius;
    shadows: typeof theme.shadows;
    transitions: typeof theme.transitions;
    breakpoints: typeof theme.breakpoints;
  }
}

export default theme;
