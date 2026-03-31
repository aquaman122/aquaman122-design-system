/**
 * Callout 컴포넌트
 * Figma: callout/basic (node: 40:3311), callout/feedback (node: 40:3304, 40:26268)
 *
 * basic     — 일반 콜아웃 (중립 배경/테두리)
 * feedback  — 피드백 콜아웃 (positive/destructive/notifying 색상)
 *
 * 사용 지침 (Figma component description):
 *   피드백 콜아웃은 콘텐츠의 일부에서 사용자에게 긍정적이거나 위험한 상황을 알려야 할 때 사용.
 *   중요한 메시지를 강조하거나 사용자의 주의를 끌어 결과를 예측하고 올바른 행동을 하도록 돕습니다.
 */

import React from "react";

export type CalloutKind = "basic" | "feedback";
export type CalloutVariant = "positive" | "destructive" | "notifying";

export interface CalloutProps {
  kind?: CalloutKind;
  /** kind="feedback" 일 때 색상 변형 */
  variant?: CalloutVariant;
  /** 선택적 제목 (title/1 텍스트 스타일) */
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/* ── 피드백 변형별 CSS 변수 매핑 ──────────────────────────── */
const feedbackStyles: Record<
  CalloutVariant,
  { bg: string; border: string; titleColor: string; bodyColor: string }
> = {
  positive: {
    bg:         "var(--color-feedback-positive-alpha-subtlest)",
    border:     "var(--color-feedback-positive-alpha-subtler)",
    titleColor: "var(--color-feedback-positive-normal)",
    bodyColor:  "var(--color-feedback-positive-normal)",
  },
  destructive: {
    bg:         "var(--color-feedback-destructive-alpha-subtlest)",
    border:     "var(--color-feedback-destructive-alpha-subtler)",
    titleColor: "var(--color-feedback-destructive-normal)",
    bodyColor:  "var(--color-feedback-destructive-normal)",
  },
  notifying: {
    bg:         "var(--color-feedback-notifying-alpha-subtlest)",
    border:     "var(--color-feedback-notifying-alpha-subtler)",
    titleColor: "var(--color-feedback-notifying-normal)",
    bodyColor:  "var(--color-feedback-notifying-normal)",
  },
};

const basicStyle = {
  bg:         "var(--color-surface-deep)",
  border:     "var(--color-stroke-assistive)",
  titleColor: "var(--color-object-boldest)",
  bodyColor:  "var(--color-object-normal)",
};

export function Callout({
  kind = "basic",
  variant = "positive",
  title,
  children,
  className = "",
}: CalloutProps) {
  const style = kind === "feedback" ? feedbackStyles[variant] : basicStyle;

  return (
    <div
      className={`overflow-clip rounded-[var(--radius-6,6px)] border border-solid px-[var(--spacing-20,20px)] py-[var(--spacing-16,16px)] flex flex-col gap-[var(--spacing-16,16px)] ${className}`}
      style={{
        backgroundColor: style.bg,
        borderColor:     style.border,
      }}
    >
      {title && (
        <p
          className="shrink-0 w-full font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-title-1)] leading-[var(--line-height-title-1)] tracking-[var(--letter-spacing-title-1)] font-[var(--font-weight-title-normal)]"
          style={{ color: style.titleColor }}
        >
          {title}
        </p>
      )}
      <p
        className="shrink-0 w-full font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-body-md)] leading-[var(--line-height-body-md)] tracking-[var(--letter-spacing-body-md)] font-[var(--font-weight-body-normal)]"
        style={{ color: style.bodyColor }}
      >
        {children}
      </p>
    </div>
  );
}

export default Callout;
