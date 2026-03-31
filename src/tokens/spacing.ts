/**
 * Spacing Tokens
 * Figma: semantic/spacing/*
 */

export const spacing = {
  0:  0,
  1:  1,
  2:  2,
  4:  4,
  6:  6,
  8:  8,
  10: 10,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  56: 56,
  64: 64,
  80: 80,
  96: 96,
  120: 120,
  160: 160,
} as const;

export type SpacingKey = keyof typeof spacing;
