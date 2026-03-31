/**
 * Semantic / Essential Color Tokens
 * Figma: 색상 > 에센셜 Essential
 *
 * 시맨틱 색상 토큰 - light/dark/alpha/inverse 변형 포함
 * 출처: Figma variable defs (BxuymHkc9xIpugrJA2UvK0)
 */

export const semanticColors = {
  /** 오브젝트(텍스트/아이콘) 색상 */
  object: {
    boldest:   "#191b24",
    bolder:    "#292c35",
    bold:      "#444650",
    normal:    "#5c5e68",
    neutral:   "#04061a8c",
    alternative: "#00031f70",
    assistive: "#02052757",
    subtle:    "#0307353b",
    subtler:   "#0f0f851a",
    subtlest:  "#5714ff08",

    inverse: {
      boldest:   "#ffffff",
      bolder:    "#e7e7f3",
      bold:      "#c5c6d1",
      normal:    "#9c9da8",
      neutral:   "#eeeffc7d",
      alternative: "#eef0fc5e",
      assistive: "#eef0fb42",
      subtle:    "#e5e7f636",
      subtler:   "#e2f0f814",
      subtlest:  "#e0e2eb05",
    },

    static: {
      boldest:   "#191b24",
      bolder:    "#292c35",
      bold:      "#444650",
      normal:    "#5c5e68",
      neutral:   "#04061a8c",
      alternative: "#00031f70",
      assistive: "#02052757",
      subtle:    "#0307353b",
      subtler:   "#0f0f851a",
      subtlest:  "#5714ff08",
    },

    staticInverse: {
      boldest:   "#ffffff",
      bolder:    "#e7e7f3",
      bold:      "#c5c6d1",
      normal:    "#9c9da8",
      neutral:   "#eeeffc7d",
      alternative: "#eef0fc5e",
      assistive: "#eef0fb42",
      subtle:    "#e5e7f636",
      subtler:   "#e2f0f814",
      subtlest:  "#e0e2eb05",
    },
  },

  /** 서피스(배경) 색상 */
  surface: {
    shallowest: "#ffffff",
    shallower:  "#ffffff",
    shallow:    "#ffffff",
    standard:   "#ffffff",
    deep:       "#faf8ff",
    deeper:     "#f2f3ff",
    deepest:    "#ecedf9",

    inverse: {
      shallowest: "#393b44",
      shallower:  "#292c35",
      shallow:    "#21232c",
      standard:   "#191b24",
      deep:       "#1d1f28",
      deeper:     "#21232c",
      deepest:    "#252830",
    },

    static: {
      shallowest: "#ffffff",
      shallower:  "#ffffff",
      shallow:    "#ffffff",
      standard:   "#ffffff",
      deep:       "#faf8ff",
      deeper:     "#f2f3ff",
      deepest:    "#ecedf9",
    },

    staticInverse: {
      shallowest: "#393b44",
      shallower:  "#292c35",
      shallow:    "#21232c",
      standard:   "#191b24",
      deep:       "#1d1f28",
      deeper:     "#21232c",
      deepest:    "#252830",
    },
  },

  /** 스트로크(테두리) 색상 */
  stroke: {
    bold:       "#50525c",
    normal:     "#757681",
    neutral:    "#9c9da8",
    alternative: "#b7b8c3",
    subtle:     "#e1e2ee",
    subtler:    "#ecedf9",
    assistive:  "#d3d4df",
    weight: {
      1: 1,
    },

    inverse: {
      bold:       "#a9aab6",
      normal:     "#81838e",
      neutral:    "#5c5e68",
      alternative: "#444650",
      assistive:  "#393b44",
      subtle:     "#2e3039",
      subtler:    "#252830",
    },

    alpha: {
      bold:       "#010413b0",
      normal:     "#04061a8c",
      neutral:    "#01042363",
      alternative: "#070a314a",
      subtle:     "#050c711f",
      assistive:  "#0b104c2e",
      subtler:    "#121db514",
    },

    alphaInverse: {
      bold:       "#f1f1feab",
      normal:     "#eeeffc7d",
      neutral:    "#eceef952",
      alternative: "#e5e7f636",
      assistive:  "#f0f2fa26",
      subtle:     "#eaecf61a",
      subtler:    "#e1f4ec0f",
    },
  },

  /** 필(채움) 색상 */
  fill: {
    boldest:    "#191b24",
    bolder:     "#292c35",
    bold:       "#444650",
    normal:     "#5c5e68",
    neutral:    "#04061a8c",
    alternative: "#00031f70",
    assistive:  "#02052757",
    subtle:     "#0307353b",
    subtler:    "#0f0f851a",
    subtlest:   "#5714ff08",

    inverse: {
      boldest:   "#ffffff",
      bolder:    "#e7e7f3",
      bold:      "#c5c6d1",
      normal:    "#9c9da8",
      neutral:   "#eeeffc7d",
      alternative: "#eef0fc5e",
      assistive: "#eef0fb42",
      subtle:    "#e5e7f636",
      subtler:   "#e2f0f814",
      subtlest:  "#e0e2eb05",
    },
  },

  /** 액센트(브랜드) 색상 */
  accent: {
    bolder:     "#001d83",
    bold:       "#0031c5",
    normal:     "#2a4de2",
    neutral:    "#4a68fc",
    alternative: "#7087ff",
    assistive:  "#95a6ff",
    subtle:     "#bac3ff",
    subtler:    "#e5e6ff",
    subtlest:   "#fbf8ff",

    inverse: {
      bolder:     "#e5e6ff",
      bold:       "#bac3ff",
      normal:     "#8397ff",
      neutral:    "#5d78ff",
      alternative: "#3b5aef",
      assistive:  "#163ed6",
      subtle:     "#0031c5",
      subtler:    "#001d83",
      subtlest:   "#001463",
    },

    alpha: {
      assistive:  "#3b5aef8a",
      subtle:     "#3b5aef5c",
      subtler:    "#3b5aef29",
      subtlest:   "#3b5aef0d",
    },

    alphaInverse: {
      assistive:  "#7087ff8a",
      subtle:     "#7087ff5c",
      subtler:    "#7087ff29",
      subtlest:   "#7087ff0d",
    },
  },

  /** 커튼(오버레이) 색상 */
  curtain: {
    bright: "#ffffff3b",
    dim:    "#191b243b",
    dimmer: "#191b2470",
  },

  /** 인터랙션 색상 */
  interaction: {
    bold:      "#191b24",
    normal:    "#50525c",
    assistive: "#8f909b",
    subtle:    "#b7b8c3",
    focus:     "#7087ff",

    inverse: {
      bold:      "#ffffff",
      normal:    "#a9aab6",
      assistive: "#686a74",
      subtle:    "#444650",
      focus:     "#4a68fc",
    },
  },

  /** 시스템 색상 */
  system: {
    white: "#ffffff",
    black: "#000000",
  },

  /** 불투명도 */
  opacity: {
    100: 100,
  },
} as const;
