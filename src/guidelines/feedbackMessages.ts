/**
 * 피드백 메세지 (Feedback Messages) 가이드라인
 * Figma: 디자인시스템 > 피드백 메세지 (node: 40:10312)
 *
 * 사용자에게 상황, 결과, 오류를 전달할 때 따르는 메시지 작성 지침입니다.
 */

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────

export type FeedbackMessageType = "general" | "success" | "error";

export interface FeedbackMessage {
  type: FeedbackMessageType;
  title?: string;
  content: string;
}

// ──────────────────────────────────────────────────────────────
// 1. 기본 지침 (Basic Guidelines)
// ──────────────────────────────────────────────────────────────

/**
 * 1-1. 구성 순서
 *
 * 메시지는 상황 → 영향 → 행동 순서로 설명합니다.
 * 행동을 먼저 설명하는 역순은 사용하지 않습니다.
 *
 * ✅ 사용합니다:
 *   "연결된 항목이 삭제됩니다." (상황 → 영향)
 *
 * ❌ 사용하지 않습니다:
 *   "연결된 항목이 삭제될 수 있어요." (불확실한 표현)
 */
export const messageOrderRule = {
  order: ["상황", "영향", "행동"] as const,
  principle: "상황과 영향을 먼저 설명한 뒤, 필요한 경우 행동을 안내합니다.",
  examples: {
    do: ["연결된 항목이 삭제됩니다."],
    dont: ["연결된 항목이 삭제될 수 있어요."],
  },
} as const;

/**
 * 1-2. 목적 설정
 *
 * 메시지의 목적은 하나만 설정합니다.
 * - 정보 전달 목적: 현재 상황이나 결과를 알립니다.
 * - 행동 요구 목적: 사용자에게 특정 행동을 요청합니다.
 * 두 목적을 혼용하지 않습니다.
 *
 * ✅ 사용합니다:
 *   "다른 페이지로 이동합니다." (정보 전달)
 *
 * ❌ 사용하지 않습니다:
 *   "다른 페이지로 이동할까요?" (의중 탐색 — 목적 혼용)
 */
export const messagePurposeRule = {
  types: {
    inform: "정보/상황 전달 — 현재 상태나 결과를 사용자에게 알립니다.",
    action: "행동 요구 — 사용자에게 특정 행동을 명확히 요청합니다.",
  },
  principle: "한 메시지에 하나의 목적만 담습니다. 정보 전달과 행동 요구를 혼용하지 않습니다.",
  examples: {
    do: ["다른 페이지로 이동합니다."],
    dont: ["다른 페이지로 이동할까요?"],
  },
} as const;

/**
 * 1-3. 전문 용어 사용 지양
 *
 * 사용자가 이해하기 어려운 기술적 전문 용어는 사용하지 않습니다.
 * 일반 사용자가 이해할 수 있는 표현으로 대체합니다.
 */
export const technicalJargonRule = {
  principle: "기술적 전문 용어 대신 일반 사용자가 이해할 수 있는 표현을 사용합니다.",
  examples: {
    dont: ["HTTP 404 오류가 발생했습니다.", "NULL 포인터 예외가 발생했습니다."],
    do: ["페이지를 찾을 수 없습니다.", "처리 중 오류가 발생했습니다."],
  },
} as const;

/**
 * 1-4. 책임 명시
 *
 * 서비스 책임과 사용자 책임을 명확히 구분하여 안내합니다.
 * 책임 소재가 불분명한 메시지는 사용하지 않습니다.
 */
export const responsibilityRule = {
  principle: "서비스 문제와 사용자 입력 오류를 명확히 구분하여 안내합니다.",
  serviceResponsibility: "서비스 오류는 서비스 측 문제임을 명시합니다.",
  userResponsibility: "사용자 입력 오류는 무엇을 수정해야 하는지 명확히 안내합니다.",
} as const;

// ──────────────────────────────────────────────────────────────
// 2. 구조 (Structure)
// ──────────────────────────────────────────────────────────────

/**
 * 2-1. 제목 (선택)
 *
 * 제목은 선택 사항입니다.
 * 통보 지향의 간결한 문장을 사용하며, 의중 탐색형 표현은 사용하지 않습니다.
 * 제목 작성 시 4. 제목/부제목 가이드라인을 따릅니다.
 */
export const messageTitleRule = {
  required: false,
  principle: "통보 지향의 간결한 문장 사용, 의중 탐색 표현 금지",
  examples: {
    do: ["파일 업로드 완료", "연결 오류"],
    dont: ["파일 업로드가 완료된 것 같은데요?", "연결에 문제가 있을 수도 있어요"],
  },
} as const;

/**
 * 2-2. 내용 (필수)
 *
 * 내용은 필수입니다.
 * 원인, 영향, 해결 방법을 포함하여 작성합니다.
 * 텍스트 스타일: body/md (16px, Regular/Bold, lh 25.6, ls 0.045)
 */
export const messageContentRule = {
  required: true,
  components: ["원인", "영향", "해결 방법"] as const,
  principle: "무엇이 왜 발생했고, 어떻게 해결할 수 있는지를 간결하게 안내합니다.",
  textStyle: "body/md",
} as const;

// ──────────────────────────────────────────────────────────────
// 3. 유형 (Types)
// ──────────────────────────────────────────────────────────────

/**
 * 3-1. 일반 피드백 (General)
 *
 * 정보나 현재 상황을 안내할 때 사용합니다.
 * 사용자 행동의 결과나 현재 상태를 중립적으로 전달합니다.
 */
export const generalFeedbackRule = {
  purpose: "정보/상황 안내",
  principle: "현재 상태나 상황을 중립적으로 전달합니다.",
  examples: {
    do: [
      "이 보드는 읽기 전용입니다. 편집하려면 복제한 뒤 사용해주세요.",
      "연결된 항목이 삭제됩니다.",
    ],
    dont: [
      "이 보드의 상태를 확인해주세요.", // 모호한 안내 — 원인/해결방법 없음
    ],
  },
} as const;

/**
 * 3-2. 성공 피드백 (Success)
 *
 * 작업이 완료되었음을 알릴 때 사용합니다.
 * 감탄 표현(!, 잘하셨어요 등)은 사용하지 않습니다.
 *
 * ✅ 사용합니다:
 *   "파일 업로드가 완료되었습니다."
 *
 * ❌ 사용하지 않습니다:
 *   "성공적으로 완료되었습니다!" (감탄 표현, 막연한 내용)
 */
export const successFeedbackRule = {
  purpose: "작업 완료 결과 안내",
  principle: "작업이 완료되었음을 담담하게 전달합니다. 감탄 표현은 사용하지 않습니다.",
  restrictions: ["느낌표(!) 사용 금지", "과도한 칭찬/감탄 표현 금지"],
  examples: {
    do: ["파일 업로드가 완료되었습니다.", "저장되었습니다."],
    dont: ["성공적으로 완료되었습니다!", "잘하셨어요! 파일이 업로드됐어요 🎉"],
  },
} as const;

/**
 * 3-3. 에러 피드백 (Error)
 *
 * 오류가 발생했을 때 사용합니다.
 * 원인과 해결 방법을 함께 제시합니다.
 * 막연한 오류 안내는 사용하지 않습니다.
 *
 * ✅ 사용합니다:
 *   "올바른 이메일 형식을 완성해주세요."
 *
 * ❌ 사용하지 않습니다:
 *   "입력된 값에 오류가 있습니다." (원인/해결방법 없음)
 */
export const errorFeedbackRule = {
  purpose: "오류 원인 및 해결 방법 안내",
  principle: "무엇이 잘못됐고, 어떻게 해결할 수 있는지를 명확히 안내합니다.",
  components: ["오류 원인", "해결 방법"] as const,
  examples: {
    do: [
      "올바른 이메일 형식을 완성해주세요.",
      "파일 크기가 초과되었습니다. 10MB 이하의 파일을 업로드해주세요.",
    ],
    dont: [
      "입력된 값에 오류가 있습니다.", // 원인·해결방법 없음
      "오류가 발생했습니다.",          // 막연한 안내
    ],
  },
} as const;

// ──────────────────────────────────────────────────────────────
// Export
// ──────────────────────────────────────────────────────────────

export const feedbackMessageGuidelines = {
  basic: {
    order: messageOrderRule,
    purpose: messagePurposeRule,
    technicalJargon: technicalJargonRule,
    responsibility: responsibilityRule,
  },
  structure: {
    title: messageTitleRule,
    content: messageContentRule,
  },
  types: {
    general: generalFeedbackRule,
    success: successFeedbackRule,
    error: errorFeedbackRule,
  },
} as const;

export type FeedbackMessageGuidelines = typeof feedbackMessageGuidelines;
