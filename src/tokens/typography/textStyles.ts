/**
 * Text Style Tokens
 * Figma: semantic/textStyle/*
 *
 * 각 스타일은 fontSize(px), fontWeight, lineHeight(px), letterSpacing(px) 포함
 * 출처: Figma variable defs (BxuymHkc9xIpugrJA2UvK0)
 */

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
}

/** Primitive font scale */
export const primitiveFont = {
  size: {
    title:  { 1: 20, 2: 24, 3: 28, 4: 32 },
    body:   { "2xs": 13, sm: 15, md: 16 },
    label:  { xs: 12, sm: 13, md: 15, lg: 16 },
    syntax: { xs: 12, sm: 13, lg: 16 },
  },
  weight: {
    title:  { normal: 570, bold: 620 },
    body:   { normal: 400, bold: 430 },
    label:  { subtle: 400, normal: 450, bold: 500 },
    syntax: { normal: 400 },
  },
  lineHeight: {
    title:  { 1: 26, 2: 31.2, 3: 36.4, 4: 41.6 },
    body:   { "2xs": 20.8, sm: 24, md: 25.6 },
    label:  { xs: 18, sm: 19.5, md: 22.5, lg: 24 },
    syntax: { xs: 20.4, sm: 22.1, lg: 27.2 },
  },
  letterSpacing: {
    title:  { 1: -0.22, 2: -0.36, 3: -0.48, 4: -0.64 },
    body:   { "2xs": 0.08, sm: 0.056, md: 0.045 },
    label:  { xs: -0.05, sm: -0.08, md: -0.12, lg: -0.16 },
    syntax: { xs: 0, sm: 0, lg: 0 },
  },
} as const;

/** Semantic text styles */
export const textStyles = {
  // ── Title ──────────────────────────────────────────────────
  title: {
    /** 20px / SemiBold(570) / lh 26 / ls -0.22 */
    1: {
      fontFamily: "Pretendard Variable",
      fontSize: 20,
      fontWeight: 570,
      lineHeight: 26,
      letterSpacing: -0.22,
    } satisfies TextStyle,
    /** 24px / SemiBold(570) / lh 31.2 / ls -0.36 */
    2: {
      fontFamily: "Pretendard Variable",
      fontSize: 24,
      fontWeight: 570,
      lineHeight: 31.2,
      letterSpacing: -0.36,
    } satisfies TextStyle,
    /** 28px / SemiBold(620) / lh 36.4 / ls -0.48 */
    3: {
      fontFamily: "Pretendard Variable",
      fontSize: 28,
      fontWeight: 620,
      lineHeight: 36.4,
      letterSpacing: -0.48,
    } satisfies TextStyle,
    /** 32px / SemiBold(620) / lh 41.6 / ls -0.64 */
    4: {
      fontFamily: "Pretendard Variable",
      fontSize: 32,
      fontWeight: 620,
      lineHeight: 41.6,
      letterSpacing: -0.64,
    } satisfies TextStyle,
  },

  // ── Body ───────────────────────────────────────────────────
  body: {
    "2xs": {
      /** 13px / Regular(400) / lh 20.8 / ls 0.08 */
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 13,
        fontWeight: 400,
        lineHeight: 20.8,
        letterSpacing: 0.08,
      } satisfies TextStyle,
      /** 13px / Medium(430) / lh 20.8 / ls 0.08 */
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 13,
        fontWeight: 430,
        lineHeight: 20.8,
        letterSpacing: 0.08,
      } satisfies TextStyle,
    },
    /** 15px / Regular(400) / lh 24 / ls 0.056 */
    sm: {
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 15,
        fontWeight: 400,
        lineHeight: 24,
        letterSpacing: 0.056,
      } satisfies TextStyle,
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 15,
        fontWeight: 430,
        lineHeight: 24,
        letterSpacing: 0.056,
      } satisfies TextStyle,
    },
    /** 16px / Regular(400) / lh 25.6 / ls 0.045 — 피드백 메세지, 본문 기본 */
    md: {
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 16,
        fontWeight: 400,
        lineHeight: 25.6,
        letterSpacing: 0.045,
      } satisfies TextStyle,
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 16,
        fontWeight: 430,
        lineHeight: 25.6,
        letterSpacing: 0.045,
      } satisfies TextStyle,
    },
  },

  // ── Label ──────────────────────────────────────────────────
  label: {
    xs: {
      /** 12px / Regular(400) / lh 18 / ls -0.05 */
      subtle: {
        fontFamily: "Pretendard Variable",
        fontSize: 12,
        fontWeight: 400,
        lineHeight: 18,
        letterSpacing: -0.05,
      } satisfies TextStyle,
      /** 12px / Medium(450) / lh 18 / ls -0.05 */
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 12,
        fontWeight: 450,
        lineHeight: 18,
        letterSpacing: -0.05,
      } satisfies TextStyle,
      /** 12px / SemiBold(500) / lh 18 / ls -0.05 */
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 18,
        letterSpacing: -0.05,
      } satisfies TextStyle,
    },
    sm: {
      /** 13px / Regular(400) / lh 19.5 / ls -0.08 */
      subtle: {
        fontFamily: "Pretendard Variable",
        fontSize: 13,
        fontWeight: 400,
        lineHeight: 19.5,
        letterSpacing: -0.08,
      } satisfies TextStyle,
      /** 13px / Medium(450) / lh 19.5 / ls -0.08 */
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 13,
        fontWeight: 450,
        lineHeight: 19.5,
        letterSpacing: -0.08,
      } satisfies TextStyle,
      /** 13px / SemiBold(500) / lh 19.5 / ls -0.08 */
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 13,
        fontWeight: 500,
        lineHeight: 19.5,
        letterSpacing: -0.08,
      } satisfies TextStyle,
    },
    md: {
      /** 15px / Regular(400) / lh 22.5 / ls -0.12 */
      subtle: {
        fontFamily: "Pretendard Variable",
        fontSize: 15,
        fontWeight: 400,
        lineHeight: 22.5,
        letterSpacing: -0.12,
      } satisfies TextStyle,
      /** 15px / Medium(450) / lh 22.5 / ls -0.12 */
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 15,
        fontWeight: 450,
        lineHeight: 22.5,
        letterSpacing: -0.12,
      } satisfies TextStyle,
      /** 15px / SemiBold(500) / lh 22.5 / ls -0.12 */
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 15,
        fontWeight: 500,
        lineHeight: 22.5,
        letterSpacing: -0.12,
      } satisfies TextStyle,
    },
    lg: {
      /** 16px / Medium(450) / lh 24 / ls -0.16 */
      normal: {
        fontFamily: "Pretendard Variable",
        fontSize: 16,
        fontWeight: 450,
        lineHeight: 24,
        letterSpacing: -0.16,
      } satisfies TextStyle,
      /** 16px / SemiBold(500) / lh 24 / ls -0.16 */
      bold: {
        fontFamily: "Pretendard Variable",
        fontSize: 16,
        fontWeight: 500,
        lineHeight: 24,
        letterSpacing: -0.16,
      } satisfies TextStyle,
    },
  },

  // ── Syntax ─────────────────────────────────────────────────
  syntax: {
    /** 12px / Regular(400) / lh 20.4 / ls 0 */
    xs: {
      fontFamily: "D2Coding",
      fontSize: 12,
      fontWeight: 400,
      lineHeight: 20.4,
      letterSpacing: 0,
    } satisfies TextStyle,
    /** 13px / Regular(400) / lh 22.1 / ls 0 */
    sm: {
      fontFamily: "D2Coding",
      fontSize: 13,
      fontWeight: 400,
      lineHeight: 22.1,
      letterSpacing: 0,
    } satisfies TextStyle,
    /** 16px / Regular(400) / lh 27.2 / ls 0 */
    lg: {
      fontFamily: "D2Coding",
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 27.2,
      letterSpacing: 0,
    } satisfies TextStyle,
  },
} as const;
