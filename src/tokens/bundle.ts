/**
 * 전체 디자인 토큰 번들
 * 단일 객체로 모든 토큰에 접근
 */

import { primitiveColors } from "./colors/primitive";
import { semanticColors } from "./colors/semantic";
import { themeColors } from "./colors/theme";
import { feedbackColors } from "./colors/feedback";
import {
  FONT,
  typeface,
  fontFamily,
  textStyles,
  textColor,
  letterSpacingMap,
  lineHeightGuide,
  primitiveFont,
} from "./typography";
import { spacing } from "./spacing";
import { radius } from "./radius";
import { strokeWeight } from "./stroke";
import { opacity } from "./opacity";
import { shadow } from "./shadow";
import { position, margin } from "./position";

const tokens = {
  colors: {
    primitive: primitiveColors,
    semantic:  semanticColors,
    theme:     themeColors,
    feedback:  feedbackColors,
  },
  typography: {
    FONT,
    typeface,
    fontFamily,
    textStyles,
    textColor,
    letterSpacingMap,
    lineHeightGuide,
    font: primitiveFont,
  },
  spacing,
  radius,
  stroke: strokeWeight,
  opacity,
  shadow,
  position,
  margin,
} as const;

export default tokens;
export type DesignTokens = typeof tokens;
