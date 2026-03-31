/**
 * Typeface (Font Family) Tokens
 * Figma: primitive/typeface/*
 */

export const typeface = {
  /** 타이틀용 폰트 */
  title: "Pretendard Variable",
  /** 본문용 폰트 */
  body: "Pretendard Variable",
  /** 레이블용 폰트 */
  label: "Pretendard Variable",
  /** 코드/신택스용 폰트 */
  syntax: "D2Coding",
} as const;

/**
 * 폰트 패밀리 CSS 값 (fallback 포함)
 */
export const fontFamily = {
  pretendard:
    '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  d2coding: '"D2Coding", "D2 coding", Consolas, monospace',
} as const;
