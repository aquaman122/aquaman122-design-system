/**
 * @aquaman122/design-system
 *
 * 네일사이트 디자인 시스템 — 전체 진입점
 *
 * 사용법:
 *   import { primitiveColors, semanticColors, themeColors, feedbackColors } from '@aquaman122/design-system'
 *   import { textStyles, spacing, radius } from '@aquaman122/design-system'
 *
 * CSS 변수 사용:
 *   import '@aquaman122/design-system/css'
 */

export * from "./tokens";

/** 전체 디자인 토큰 객체 (단일 진입점) */
export { default as tokens, type DesignTokens } from "./tokens/bundle";

/** 디자인 가이드라인 (문법, 피드백 메세지, 디자인 컨벤션) */
export * from "./guidelines";
