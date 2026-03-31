/**
 * Shadow / Elevation Tokens
 * Figma: semantic/shadow/*
 *
 * 세 가지 그림자 레벨: embossed(미세) → floated(중간) → overlay(강조)
 * 출처: Figma variable defs (BxuymHkc9xIpugrJA2UvK0)
 */

export interface ShadowLayer {
  type: "drop-shadow";
  color: string;
  offsetX: number;
  offsetY: number;
  blur: number;
  spread: number;
}

export interface Shadow {
  layers: ShadowLayer[];
  /** CSS box-shadow 문자열 */
  css: string;
}

/**
 * embossed — 매우 미세한 그림자 (카드 내부 요소 등)
 * DROP_SHADOW (shade/4, y:2, blur:4) + (shade/2, y:0, blur:2)
 */
export const shadowEmbossed: Shadow = {
  layers: [
    { type: "drop-shadow", color: "#191b240a", offsetX: 0, offsetY: 2, blur: 4,  spread: 0 },
    { type: "drop-shadow", color: "#191b2405", offsetX: 0, offsetY: 0, blur: 2,  spread: 0 },
  ],
  css: "0 2px 4px #191b240a, 0 0px 2px #191b2405",
};

/**
 * floated — 중간 그림자 (드롭다운, 팝오버 등)
 * DROP_SHADOW (shade/12, y:4, blur:8) + (shade/8, y:3, blur:4) + (shade/4, y:0, blur:2)
 */
export const shadowFloated: Shadow = {
  layers: [
    { type: "drop-shadow", color: "#191b241f", offsetX: 0, offsetY: 4, blur: 8,  spread: 0 },
    { type: "drop-shadow", color: "#191b2414", offsetX: 0, offsetY: 3, blur: 4,  spread: 0 },
    { type: "drop-shadow", color: "#191b240a", offsetX: 0, offsetY: 0, blur: 2,  spread: 0 },
  ],
  css: "0 4px 8px #191b241f, 0 3px 4px #191b2414, 0 0px 2px #191b240a",
};

/**
 * overlay — 강한 그림자 (다이얼로그, 모달 등)
 * DROP_SHADOW (shade/16, y:8, blur:16) + (shade/12, y:3, blur:8) + (shade/8, y:0, blur:4)
 */
export const shadowOverlay: Shadow = {
  layers: [
    { type: "drop-shadow", color: "#191b2429", offsetX: 0, offsetY: 8,  blur: 16, spread: 0 },
    { type: "drop-shadow", color: "#191b241f", offsetX: 0, offsetY: 3,  blur: 8,  spread: 0 },
    { type: "drop-shadow", color: "#191b2414", offsetX: 0, offsetY: 0,  blur: 4,  spread: 0 },
  ],
  css: "0 8px 16px #191b2429, 0 3px 8px #191b241f, 0 0px 4px #191b2414",
};

export const shadow = {
  embossed: shadowEmbossed,
  floated:  shadowFloated,
  overlay:  shadowOverlay,
} as const;

export type ShadowKey = keyof typeof shadow;
