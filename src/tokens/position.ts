/**
 * Position Tokens
 * Figma: semantic/position/*
 *
 * shadow offset 및 레이아웃 포지셔닝에 사용되는 수치 토큰입니다.
 * 출처: Figma variable defs (BxuymHkc9xIpugrJA2UvK0)
 */

export const position = {
  0: 0,
  2: 2,
  3: 3,
  4: 4,
  8: 8,
} as const;

export type PositionKey = keyof typeof position;

/**
 * Margin Tokens
 * Figma: semantic/margin/*
 *
 * 페이지/컨테이너 여백에 사용되는 시맨틱 마진 토큰입니다.
 */
export const margin = {
  /** 24px — medium 여백 */
  md: 24,
  /** 28px — large 여백 */
  lg: 28,
} as const;

export type MarginKey = keyof typeof margin;
