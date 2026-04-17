/**
 * Text Style Tokens
 * KT마켓 타이포그래피 가이드 기준
 *
 * lineHeight: 비율 기반 (1.0 ~ 1.6)
 * letterSpacing: px 단위 (fontSize별 매핑)
 * fontWeight: 400(Regular), 500(Medium), 700(Bold), 800(ExtraBold)
 */

import { FONT } from "./typeface";

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
}

// ── letterSpacing 룩업 테이블 ──────────────────────────────────
/**
 * fontSize → letterSpacing(px) 매핑
 * CSS 토큰에서 역산한 값
 */
export const letterSpacingMap: Record<number, number> = {
  11: -0.16,
  12: -0.24,
  13: -0.24,
  14: -0.24,
  15: -0.3,
  16: -0.3,
  17: -0.34,
  18: -0.36,
  20: -0.4,
  21: -0.42,
  22: -0.44,
  24: -0.5,
  26: -0.5,
  28: -1,
} as const;

/** fontSize에 맞는 letterSpacing을 반환. 24 이상은 -0.5, 28은 -1 */
export function getLetterSpacing(fontSize: number): number {
  if (fontSize in letterSpacingMap) return letterSpacingMap[fontSize];
  if (fontSize >= 28) return -1;
  if (fontSize >= 24) return -0.5;
  return -0.24; // 기본값
}

// ── lineHeight 가이드 ─────────────────────────────────────────
/**
 * 용도별 lineHeight 비율
 *
 * | 용도           | lineHeight | fontSize 범위 |
 * |----------------|------------|---------------|
 * | 대형 가격·숫자 | 1.1        | 28+           |
 * | 헤딩·가격      | 1.2        | 21–27         |
 * | 소제목         | 1.3        | 18–20         |
 * | 섹션 타이틀    | 1.4        | 14–17         |
 * | 본문·설명      | 1.5        | 12–14         |
 * | 긴 본문·공지   | 1.6        | 12–14 (여러줄)|
 * | 뱃지·단일행    | 1 or 1.2   | 버튼, 배지    |
 */
export const lineHeightGuide = {
  largePrice: 1.1,
  heading: 1.2,
  subtitle: 1.3,
  sectionTitle: 1.4,
  body: 1.5,
  longBody: 1.6,
  badge: 1,
} as const;

// ── 색상 토큰 ─────────────────────────────────────────────────
/** 타이포그래피에 사용되는 색상 토큰 */
export const textColor = {
  /** 본문, 제목, 가격 */
  primary: "#24292E",
  /** 서브 레이블, 보조 설명 */
  secondary: "#3F4750",
  /** 비활성, 힌트, 구분자 */
  muted: "#868E96",
  /** 비활성 상태 */
  disabled: "#ADB5BD",
  /** 강조, 링크, CTA */
  brand: "#0066FF",
  /** 경고, 오류 */
  error: "#EF4444",
  /** 반전 (버튼 위 흰색 등) */
  inverse: "#FFFFFF",
} as const;

// ── 시맨틱 텍스트 스타일 ──────────────────────────────────────
/** 역할 기반 텍스트 스타일 프리셋 */
export const textStyles = {
  /** 대형 가격 — 22/800/1.2/-0.44, tabular-nums 권장 */
  largePrice: {
    fontFamily: FONT,
    fontSize: 22,
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: -0.44,
  } satisfies TextStyle,

  /** 섹션 타이틀 — 17/700/1.4/-0.34 */
  sectionTitle: {
    fontFamily: FONT,
    fontSize: 17,
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: -0.34,
  } satisfies TextStyle,

  /** 카드 소제목 (강조) — 14/700/1.4/-0.24 */
  cardSubtitle: {
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: -0.24,
  } satisfies TextStyle,

  /** 본문 설명 — 13/500/1.5/-0.24 */
  body: {
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.5,
    letterSpacing: -0.24,
  } satisfies TextStyle,

  /** 보조 레이블 (muted) — 12/500/1.5/-0.24 */
  mutedLabel: {
    fontFamily: FONT,
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 1.5,
    letterSpacing: -0.24,
  } satisfies TextStyle,

  /** 긴 안내문 / 공지 — 12/400/1.6/-0.24 */
  notice: {
    fontFamily: FONT,
    fontSize: 12,
    fontWeight: 400,
    lineHeight: 1.6,
    letterSpacing: -0.24,
  } satisfies TextStyle,

  /** 버튼 텍스트 (primary CTA) — 17/700/1/-0.3 */
  buttonPrimary: {
    fontFamily: FONT,
    fontSize: 17,
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: -0.3,
  } satisfies TextStyle,

  /** 버튼 텍스트 (secondary / outline) — 13/500/1.5/+0.08 */
  buttonSecondary: {
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.5,
    letterSpacing: 0.08,
  } satisfies TextStyle,
} as const;

// ── Primitive 폰트 스케일 (선택적 조합용) ────────────────────
/** 개별 fontSize/fontWeight를 조합해서 사용할 때 참조 */
export const primitiveFont = {
  size: {
    11: 11, 12: 12, 13: 13, 14: 14, 15: 15,
    16: 16, 17: 17, 18: 18, 20: 20, 21: 21,
    22: 22, 24: 24, 28: 28,
  },
  weight: {
    regular: 400,
    medium: 500,
    bold: 700,
    extraBold: 800,
  },
} as const;
