/**
 * Theme Color Tokens
 * Figma: 색상 > 테마 Theme
 *
 * 16가지 색상 테마 × bolder~subtler 스케일 + alpha 변형
 * 출처: Figma variable defs (BxuymHkc9xIpugrJA2UvK0)
 */

const createThemeScale = (values: {
  bolder: string;
  bold: string;
  normal: string;
  neutral: string;
  alternative: string;
  assistive: string;
  subtle: string;
  subtler: string;
  alpha: {
    assistive: string;
    subtle: string;
    subtler: string;
    subtlest: string;
  };
}) => values;

export const themeColors = {
  red: createThemeScale({
    bolder:      "#600008",
    bold:        "#930012",
    normal:      "#ba1a22",
    neutral:     "#dd3737",
    alternative: "#ff5450",
    assistive:   "#ff8981",
    subtle:      "#ffb3ad",
    subtler:     "#ffe2df",
    alpha: {
      assistive: "#cb292d8a",
      subtle:    "#cb292d5c",
      subtler:   "#cb292d29",
      subtlest:  "#cb292d0d",
    },
  }),

  orange: createThemeScale({
    bolder:      "#4e1d00",
    bold:        "#783100",
    normal:      "#9e4300",
    neutral:     "#c55500",
    alternative: "#ec690a",
    assistive:   "#ff8d4c",
    subtle:      "#ffb691",
    subtler:     "#ffe2d6",
    alpha: {
      assistive: "#b14c008a",
      subtle:    "#b14c005c",
      subtler:   "#b14c0029",
      subtlest:  "#b14c000d",
    },
  }),

  amber: createThemeScale({
    bolder:      "#412600",
    bold:        "#653e00",
    normal:      "#855400",
    neutral:     "#a66a00",
    alternative: "#c98100",
    assistive:   "#ed9900",
    subtle:      "#ffb95d",
    subtler:     "#ffe4c7",
    alpha: {
      assistive: "#955f008a",
      subtle:    "#955f005c",
      subtler:   "#955f0029",
      subtlest:  "#955f000d",
    },
  }),

  yellow: createThemeScale({
    bolder:      "#3a2a00",
    bold:        "#5b4300",
    normal:      "#785a00",
    neutral:     "#967100",
    alternative: "#b68a00",
    assistive:   "#d7a300",
    subtle:      "#f7be20",
    subtler:     "#ffe5b2",
    alpha: {
      assistive: "#8765008a",
      subtle:    "#8765005c",
      subtler:   "#87650029",
      subtlest:  "#8765000d",
    },
  }),

  lime: createThemeScale({
    bolder:      "#1d3200",
    bold:        "#304f00",
    normal:      "#426900",
    neutral:     "#548400",
    alternative: "#67a000",
    assistive:   "#7abd00",
    subtle:      "#92da26",
    subtler:     "#b2fe4a",
    alpha: {
      assistive: "#4b76008a",
      subtle:    "#4b76005c",
      subtler:   "#4b760029",
      subtlest:  "#4b76000d",
    },
  }),

  green: createThemeScale({
    bolder:      "#003412",
    bold:        "#005321",
    normal:      "#006e2f",
    neutral:     "#008a3c",
    alternative: "#00a74b",
    assistive:   "#21c45d",
    subtle:      "#4ae176",
    subtler:     "#95ffa6",
    alpha: {
      assistive: "#007b358a",
      subtle:    "#007b355c",
      subtler:   "#007b3529",
      subtlest:  "#007b350d",
    },
  }),

  emerald: createThemeScale({
    bolder:      "#003321",
    bold:        "#005237",
    normal:      "#006c4a",
    neutral:     "#00885e",
    alternative: "#00a572",
    assistive:   "#21c289",
    subtle:      "#4cdfa3",
    subtler:     "#86ffc7",
    alpha: {
      assistive: "#007a548a",
      subtle:    "#007a545c",
      subtler:   "#007a5429",
      subtlest:  "#007a540d",
    },
  }),

  teal: createThemeScale({
    bolder:      "#00332d",
    bold:        "#005048",
    normal:      "#006a60",
    neutral:     "#008679",
    alternative: "#00a393",
    assistive:   "#23bfad",
    subtle:      "#4edbc9",
    subtler:     "#76feea",
    alpha: {
      assistive: "#00786c8a",
      subtle:    "#00786c5c",
      subtler:   "#00786c29",
      subtlest:  "#00786c0d",
    },
  }),

  cyan: createThemeScale({
    bolder:      "#00313b",
    bold:        "#004e5c",
    normal:      "#00687a",
    neutral:     "#008399",
    alternative: "#009eb9",
    assistive:   "#13bbda",
    subtle:      "#49d7f6",
    subtler:     "#bef0ff",
    alpha: {
      assistive: "#0075898a",
      subtle:    "#0075895c",
      subtler:   "#00758929",
      subtlest:  "#0075890d",
    },
  }),

  sky: createThemeScale({
    bolder:      "#002f47",
    bold:        "#004c6e",
    normal:      "#006491",
    neutral:     "#007fb5",
    alternative: "#009adb",
    assistive:   "#35b5fb",
    subtle:      "#8aceff",
    subtler:     "#d4ebff",
    alpha: {
      assistive: "#0071a38a",
      subtle:    "#0071a35c",
      subtler:   "#0071a329",
      subtlest:  "#0071a30d",
    },
  }),

  blue: createThemeScale({
    bolder:      "#002a61",
    bold:        "#004494",
    normal:      "#005ac1",
    neutral:     "#2473e6",
    alternative: "#4c8eff",
    assistive:   "#80aaff",
    subtle:      "#adc6ff",
    subtler:     "#e0e8ff",
    alpha: {
      assistive: "#0166d88a",
      subtle:    "#0166d85c",
      subtler:   "#0166d829",
      subtlest:  "#0166d80d",
    },
  }),

  violet: createThemeScale({
    bolder:      "#370086",
    bold:        "#5517bd",
    normal:      "#6d3bd6",
    neutral:     "#8758f1",
    alternative: "#a078ff",
    assistive:   "#b89bff",
    subtle:      "#d0bcff",
    subtler:     "#eee4ff",
    alpha: {
      assistive: "#7a4ae38a",
      subtle:    "#7a4ae35c",
      subtler:   "#7a4ae329",
      subtlest:  "#7a4ae30d",
    },
  }),

  purple: createThemeScale({
    bolder:      "#440076",
    bold:        "#6900b2",
    normal:      "#842ad2",
    neutral:     "#9f4aed",
    alternative: "#b76cff",
    assistive:   "#cb93ff",
    subtle:      "#deb7ff",
    subtler:     "#f4e2ff",
    alpha: {
      assistive: "#923be08a",
      subtle:    "#923be05c",
      subtler:   "#923be029",
      subtlest:  "#923be00d",
    },
  }),

  fuchsia: createThemeScale({
    bolder:      "#50005d",
    bold:        "#7c008f",
    normal:      "#a200bb",
    neutral:     "#c22cdb",
    alternative: "#e14ef8",
    assistive:   "#f17eff",
    subtle:      "#faabff",
    subtler:     "#ffdefc",
    alpha: {
      assistive: "#b315cd8a",
      subtle:    "#b315cd5c",
      subtler:   "#b315cd29",
      subtlest:  "#b315cd0d",
    },
  }),

  pink: createThemeScale({
    bolder:      "#5c0034",
    bold:        "#8c0053",
    normal:      "#b4146d",
    neutral:     "#d53587",
    alternative: "#f651a1",
    assistive:   "#ff82b7",
    subtle:      "#ffb0cd",
    subtler:     "#ffe0e9",
    alpha: {
      assistive: "#c4267a8a",
      subtle:    "#c4267a5c",
      subtler:   "#c4267a29",
      subtlest:  "#c4267a0d",
    },
  }),

  rose: createThemeScale({
    bolder:      "#5f0019",
    bold:        "#91002b",
    normal:      "#bc0b3b",
    neutral:     "#e02f52",
    alternative: "#ff506b",
    assistive:   "#ff8792",
    subtle:      "#ffb2b7",
    subtler:     "#ffe1e2",
    alpha: {
      assistive: "#ce20468a",
      subtle:    "#ce20465c",
      subtler:   "#ce204629",
      subtlest:  "#ce20460d",
    },
  }),
} as const;

export type ThemeColorName = keyof typeof themeColors;
