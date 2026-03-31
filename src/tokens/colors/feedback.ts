/**
 * Feedback Color Tokens
 * Figma: 색상 > 피드백 Feedback
 *
 * positive(green), destructive(red), notifying(orange)
 * + inverse / alpha / alphaInverse 변형
 * 출처: Figma variable defs (BxuymHkc9xIpugrJA2UvK0)
 */

export const feedbackColors = {
  /** 긍정 피드백 - Green 계열 */
  positive: {
    bolder:      "#003412",
    bold:        "#005321",
    normal:      "#00b652",
    neutral:     "#008a3c",
    alternative: "#00a74b",
    assistive:   "#21c45d",
    subtle:      "#4ae176",
    subtler:     "#95ffa6",

    inverse: {
      bolder:      "#95ffa6",
      bold:        "#4ae176",
      normal:      "#00b652",
      neutral:     "#009843",
      alternative: "#007b35",
      assistive:   "#006028",
      subtle:      "#005321",
      subtler:     "#003412",
    },

    alpha: {
      assistive: "#007b358a",
      subtle:    "#007b355c",
      subtler:   "#007b3529",
      subtlest:  "#007b350d",
    },

    alphaInverse: {
      assistive: "#00a74b8a",
      subtle:    "#00a74b5c",
      subtler:   "#00a74b29",
      subtlest:  "#00a74b0d",
    },
  },

  /** 파괴적(에러/위험) 피드백 - Red 계열 */
  destructive: {
    bolder:      "#600008",
    bold:        "#930012",
    normal:      "#ba1a22",
    neutral:     "#dd3737",
    alternative: "#ff5450",
    assistive:   "#ff8981",
    subtle:      "#ffb3ad",
    subtler:     "#ffe2df",

    inverse: {
      bolder:      "#ffe2df",
      bold:        "#ffb3ad",
      normal:      "#ff7169",
      neutral:     "#ef4442",
      alternative: "#cb292d",
      assistive:   "#a80618",
      subtle:      "#930012",
      subtler:     "#600008",
    },

    alpha: {
      assistive: "#cb292d8a",
      subtle:    "#cb292d5c",
      subtler:   "#cb292d29",
      subtlest:  "#cb292d0d",
    },

    alphaInverse: {
      assistive: "#ff54508a",
      subtle:    "#ff54505c",
      subtler:   "#ff545029",
      subtlest:  "#ff54500d",
    },
  },

  /** 알림(경고) 피드백 - Orange 계열 */
  notifying: {
    bolder:      "#4e1d00",
    bold:        "#783100",
    normal:      "#9e4300",
    neutral:     "#c55500",
    alternative: "#ec690a",
    assistive:   "#ff8d4c",
    subtle:      "#ffb691",
    subtler:     "#ffe2d6",

    inverse: {
      bolder:      "#ffe2d6",
      bold:        "#ffb691",
      normal:      "#fe761c",
      neutral:     "#d95f00",
      alternative: "#b14c00",
      assistive:   "#8b3a00",
      subtle:      "#783100",
      subtler:     "#4e1d00",
    },

    alpha: {
      assistive: "#b14c008a",
      subtle:    "#b14c005c",
      subtler:   "#b14c0029",
      subtlest:  "#b14c000d",
    },

    alphaInverse: {
      assistive: "#ec690a8a",
      subtle:    "#ec690a5c",
      subtler:   "#ec690a29",
      subtlest:  "#ec690a0d",
    },
  },
} as const;
