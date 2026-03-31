/**
 * Stroke / Border Width Tokens
 * Figma: semantic/stroke/weight/*
 */

export const strokeWeight = {
  /** 0px - 없음 */
  none: 0,
  /** 1px */
  1: 1,
  /** 2px */
  2: 2,
  /** 3px */
  3: 3,
  /** 6px */
  6: 6,
} as const;

export type StrokeWeightKey = keyof typeof strokeWeight;
