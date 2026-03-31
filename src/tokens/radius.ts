/**
 * Border Radius Tokens
 * Figma: semantic/radius/*
 */

export const radius = {
  /** 0px - 없음 */
  0: 0,
  /** 4px */
  4: 4,
  /** 6px */
  6: 6,
  /** 8px */
  8: 8,
  /** 12px */
  12: 12,
  /** 16px */
  16: 16,
  /** 9999px - 완전 둥근 (pill) */
  full: 9999,
} as const;

export type RadiusKey = keyof typeof radius;
