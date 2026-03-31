/**
 * Opacity Tokens
 * Figma: semantic/opacity/*
 */

export const opacity = {
  0:   0,
  5:   5,
  8:   8,
  12:  12,
  16:  16,
  24:  24,
  32:  32,
  40:  40,
  48:  48,
  56:  56,
  64:  64,
  72:  72,
  80:  80,
  88:  88,
  96:  96,
  100: 100,
} as const;

export type OpacityKey = keyof typeof opacity;
