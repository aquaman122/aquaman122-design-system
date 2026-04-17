/**
 * Typeface (Font Family) Tokens
 * KT마켓 타이포그래피 가이드 기준
 */

/** 기본 폰트 패밀리 상수 */
export const FONT = '"Pretendard Variable", "Pretendard", sans-serif' as const;

export const typeface = {
  /** 기본 폰트 (모든 용도) */
  default: "Pretendard Variable",
} as const;

/**
 * 폰트 패밀리 CSS 값 (fallback 포함)
 */
export const fontFamily = {
  pretendard: FONT,
} as const;
