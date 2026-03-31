import type { Config } from "tailwindcss";

/**
 * Tailwind CSS 설정
 * 네일사이트 디자인시스템 토큰 연동
 *
 * CSS 변수 기반으로 연결하여 dark mode 자동 지원
 */
const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx,js,jsx,html}"],

  theme: {
    extend: {
      /* --------------------------------------------------------
         Font Family
         -------------------------------------------------------- */
      fontFamily: {
        pretendard: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        d2coding: ["D2Coding", "D2 coding", "Consolas", "monospace"],
      },

      /* --------------------------------------------------------
         Font Size + Line Height + Letter Spacing
         -------------------------------------------------------- */
      fontSize: {
        "title-1": ["var(--font-size-title-1)", { lineHeight: "var(--line-height-title-1)", letterSpacing: "var(--letter-spacing-title-1)" }],
        "title-2": ["var(--font-size-title-2)", { lineHeight: "var(--line-height-title-2)", letterSpacing: "var(--letter-spacing-title-2)" }],
        "title-3": ["var(--font-size-title-3)", { lineHeight: "var(--line-height-title-3)", letterSpacing: "var(--letter-spacing-title-3)" }],
        "title-4": ["var(--font-size-title-4)", { lineHeight: "var(--line-height-title-4)", letterSpacing: "var(--letter-spacing-title-4)" }],
        "body-2xs":  ["var(--font-size-body-2xs)", { lineHeight: "var(--line-height-body-2xs)", letterSpacing: "var(--letter-spacing-body-2xs)" }],
        "body-sm":   ["var(--font-size-body-sm)",  { lineHeight: "var(--line-height-body-sm)",  letterSpacing: "var(--letter-spacing-body-sm)" }],
        "body-md":   ["var(--font-size-body-md)",  { lineHeight: "var(--line-height-body-md)",  letterSpacing: "var(--letter-spacing-body-md)" }],
        "label-xs":  ["var(--font-size-label-xs)", { lineHeight: "var(--line-height-label-xs)", letterSpacing: "var(--letter-spacing-label-xs)" }],
        "label-sm":  ["var(--font-size-label-sm)", { lineHeight: "var(--line-height-label-sm)", letterSpacing: "var(--letter-spacing-label-sm)" }],
        "label-md":  ["var(--font-size-label-md)", { lineHeight: "var(--line-height-label-md)", letterSpacing: "var(--letter-spacing-label-md)" }],
        "label-lg":  ["var(--font-size-label-lg)", { lineHeight: "var(--line-height-label-lg)", letterSpacing: "var(--letter-spacing-label-lg)" }],
        "syntax-xs": ["var(--font-size-syntax-xs)", { lineHeight: "var(--line-height-syntax-xs)", letterSpacing: "var(--letter-spacing-syntax-xs)" }],
        "syntax-sm": ["var(--font-size-syntax-sm)", { lineHeight: "var(--line-height-syntax-sm)", letterSpacing: "var(--letter-spacing-syntax-sm)" }],
        "syntax-lg": ["var(--font-size-syntax-lg)", { lineHeight: "var(--line-height-syntax-lg)", letterSpacing: "var(--letter-spacing-syntax-lg)" }],
      },

      /* --------------------------------------------------------
         Font Weight
         -------------------------------------------------------- */
      fontWeight: {
        "title-normal":  "570",
        "title-bold":    "620",
        "body-normal":   "400",
        "body-bold":     "430",
        "label-subtle":  "400",
        "label-normal":  "450",
        "label-bold":    "500",
        "syntax-normal": "400",
      },

      /* --------------------------------------------------------
         Colors — Primitive
         -------------------------------------------------------- */
      colors: {
        /* Primitive palettes */
        red:     buildPalette("red"),
        orange:  buildPalette("orange"),
        amber:   buildPalette("amber"),
        yellow:  buildPalette("yellow"),
        lime:    buildPalette("lime"),
        green:   buildPalette("green"),
        emerald: buildPalette("emerald"),
        teal:    buildPalette("teal"),
        cyan:    buildPalette("cyan"),
        sky:     buildPalette("sky"),
        blue:    buildPalette("blue"),
        violet:  buildPalette("violet"),
        purple:  buildPalette("purple"),
        fuchsia: buildPalette("fuchsia"),
        pink:    buildPalette("pink"),
        rose:    buildPalette("rose"),

        /* Semantic — Object */
        object: {
          boldest:     "var(--color-object-boldest)",
          bolder:      "var(--color-object-bolder)",
          bold:        "var(--color-object-bold)",
          normal:      "var(--color-object-normal)",
          neutral:     "var(--color-object-neutral)",
          alternative: "var(--color-object-alternative)",
          assistive:   "var(--color-object-assistive)",
          subtle:      "var(--color-object-subtle)",
          subtler:     "var(--color-object-subtler)",
          subtlest:    "var(--color-object-subtlest)",
          inverse: {
            boldest:     "var(--color-object-inverse-boldest)",
            bolder:      "var(--color-object-inverse-bolder)",
            bold:        "var(--color-object-inverse-bold)",
            normal:      "var(--color-object-inverse-normal)",
            neutral:     "var(--color-object-inverse-neutral)",
            alternative: "var(--color-object-inverse-alternative)",
            assistive:   "var(--color-object-inverse-assistive)",
            subtle:      "var(--color-object-inverse-subtle)",
            subtler:     "var(--color-object-inverse-subtler)",
            subtlest:    "var(--color-object-inverse-subtlest)",
          },
        },

        /* Semantic — Surface */
        surface: {
          shallowest: "var(--color-surface-shallowest)",
          shallower:  "var(--color-surface-shallower)",
          shallow:    "var(--color-surface-shallow)",
          standard:   "var(--color-surface-standard)",
          deep:       "var(--color-surface-deep)",
          deeper:     "var(--color-surface-deeper)",
          deepest:    "var(--color-surface-deepest)",
          inverse: {
            shallowest: "var(--color-surface-inverse-shallowest)",
            shallower:  "var(--color-surface-inverse-shallower)",
            shallow:    "var(--color-surface-inverse-shallow)",
            standard:   "var(--color-surface-inverse-standard)",
            deep:       "var(--color-surface-inverse-deep)",
            deeper:     "var(--color-surface-inverse-deeper)",
            deepest:    "var(--color-surface-inverse-deepest)",
          },
        },

        /* Semantic — Stroke */
        stroke: {
          bold:        "var(--color-stroke-bold)",
          normal:      "var(--color-stroke-normal)",
          neutral:     "var(--color-stroke-neutral)",
          alternative: "var(--color-stroke-alternative)",
          subtle:      "var(--color-stroke-subtle)",
          subtler:     "var(--color-stroke-subtler)",
          assistive:   "var(--color-stroke-assistive)",
          alpha: {
            bold:        "var(--color-stroke-alpha-bold)",
            normal:      "var(--color-stroke-alpha-normal)",
            neutral:     "var(--color-stroke-alpha-neutral)",
            alternative: "var(--color-stroke-alpha-alternative)",
            subtle:      "var(--color-stroke-alpha-subtle)",
            assistive:   "var(--color-stroke-alpha-assistive)",
            subtler:     "var(--color-stroke-alpha-subtler)",
          },
        },

        /* Semantic — Fill */
        fill: {
          boldest:     "var(--color-fill-boldest)",
          bolder:      "var(--color-fill-bolder)",
          bold:        "var(--color-fill-bold)",
          normal:      "var(--color-fill-normal)",
          neutral:     "var(--color-fill-neutral)",
          alternative: "var(--color-fill-alternative)",
          assistive:   "var(--color-fill-assistive)",
          subtle:      "var(--color-fill-subtle)",
          subtler:     "var(--color-fill-subtler)",
          subtlest:    "var(--color-fill-subtlest)",
        },

        /* Semantic — Accent */
        accent: {
          bolder:      "var(--color-accent-bolder)",
          bold:        "var(--color-accent-bold)",
          normal:      "var(--color-accent-normal)",
          neutral:     "var(--color-accent-neutral)",
          alternative: "var(--color-accent-alternative)",
          assistive:   "var(--color-accent-assistive)",
          subtle:      "var(--color-accent-subtle)",
          subtler:     "var(--color-accent-subtler)",
          subtlest:    "var(--color-accent-subtlest)",
          alpha: {
            assistive: "var(--color-accent-alpha-assistive)",
            subtle:    "var(--color-accent-alpha-subtle)",
            subtler:   "var(--color-accent-alpha-subtler)",
            subtlest:  "var(--color-accent-alpha-subtlest)",
          },
        },

        /* Semantic — Curtain */
        curtain: {
          bright: "var(--color-curtain-bright)",
          dim:    "var(--color-curtain-dim)",
          dimmer: "var(--color-curtain-dimmer)",
        },

        /* Semantic — Interaction */
        interaction: {
          bold:      "var(--color-interaction-bold)",
          normal:    "var(--color-interaction-normal)",
          assistive: "var(--color-interaction-assistive)",
          subtle:    "var(--color-interaction-subtle)",
          focus:     "var(--color-interaction-focus)",
        },

        /* Feedback */
        feedback: {
          positive: {
            bolder:      "var(--color-feedback-positive-bolder)",
            bold:        "var(--color-feedback-positive-bold)",
            normal:      "var(--color-feedback-positive-normal)",
            neutral:     "var(--color-feedback-positive-neutral)",
            alternative: "var(--color-feedback-positive-alternative)",
            assistive:   "var(--color-feedback-positive-assistive)",
            subtle:      "var(--color-feedback-positive-subtle)",
            subtler:     "var(--color-feedback-positive-subtler)",
          },
          destructive: {
            bolder:      "var(--color-feedback-destructive-bolder)",
            bold:        "var(--color-feedback-destructive-bold)",
            normal:      "var(--color-feedback-destructive-normal)",
            neutral:     "var(--color-feedback-destructive-neutral)",
            alternative: "var(--color-feedback-destructive-alternative)",
            assistive:   "var(--color-feedback-destructive-assistive)",
            subtle:      "var(--color-feedback-destructive-subtle)",
            subtler:     "var(--color-feedback-destructive-subtler)",
          },
          notifying: {
            bolder:      "var(--color-feedback-notifying-bolder)",
            bold:        "var(--color-feedback-notifying-bold)",
            normal:      "var(--color-feedback-notifying-normal)",
            neutral:     "var(--color-feedback-notifying-neutral)",
            alternative: "var(--color-feedback-notifying-alternative)",
            assistive:   "var(--color-feedback-notifying-assistive)",
            subtle:      "var(--color-feedback-notifying-subtle)",
            subtler:     "var(--color-feedback-notifying-subtler)",
          },
        },
      },

      /* --------------------------------------------------------
         Spacing
         -------------------------------------------------------- */
      spacing: {
        0:   "var(--spacing-0)",
        1:   "var(--spacing-1)",
        2:   "var(--spacing-2)",
        4:   "var(--spacing-4)",
        6:   "var(--spacing-6)",
        8:   "var(--spacing-8)",
        10:  "var(--spacing-10)",
        12:  "var(--spacing-12)",
        16:  "var(--spacing-16)",
        20:  "var(--spacing-20)",
        24:  "var(--spacing-24)",
        32:  "var(--spacing-32)",
        40:  "var(--spacing-40)",
        48:  "var(--spacing-48)",
        56:  "var(--spacing-56)",
        64:  "var(--spacing-64)",
        80:  "var(--spacing-80)",
        96:  "var(--spacing-96)",
        120: "var(--spacing-120)",
        160: "var(--spacing-160)",
      },

      /* --------------------------------------------------------
         Border Radius
         -------------------------------------------------------- */
      borderRadius: {
        none: "var(--radius-0)",
        sm:   "var(--radius-4)",
        md:   "var(--radius-6)",
        lg:   "var(--radius-8)",
        xl:   "var(--radius-12)",
        "2xl": "var(--radius-16)",
        full: "var(--radius-full)",
      },

      /* --------------------------------------------------------
         Border Width
         -------------------------------------------------------- */
      borderWidth: {
        0: "var(--stroke-none)",
        1: "var(--stroke-1)",
        2: "var(--stroke-2)",
        3: "var(--stroke-3)",
        6: "var(--stroke-6)",
      },

      /* --------------------------------------------------------
         Box Shadow / Elevation
         -------------------------------------------------------- */
      boxShadow: {
        embossed: "var(--shadow-embossed)",
        floated:  "var(--shadow-floated)",
        overlay:  "var(--shadow-overlay)",
      },
    },
  },
  plugins: [],
};

/** Primitive 색상 팔레트를 CSS 변수로 참조 */
function buildPalette(name: string): Record<string, string> {
  const steps = [20, 40, 60, 80, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 820, 840, 860, 880, 900];
  return Object.fromEntries(steps.map((s) => [s, `var(--color-${name}-${s})`]));
}

export default config;
