/**
 * Badge 컴포넌트
 * Figma: badge/content/basic (node: 40:26278)
 *
 * 콘텐츠의 상태, 속성, 짧은 부가 정보를 시각적으로 강조할 때 사용합니다.
 * 텍스트 크기는 size prop으로 제어하며, label 내부 속성을 직접 조작하지 않습니다.
 */

import React from "react";

export type BadgeSize    = "xs" | "sm" | "md";
export type BadgeVariant = "accent" | "positive" | "destructive" | "notifying" | "neutral";

export interface BadgeProps {
  children: React.ReactNode;
  size?: BadgeSize;
  variant?: BadgeVariant;
  className?: string;
}

const sizeStyles: Record<BadgeSize, string> = {
  xs: "px-[var(--spacing-4,4px)] py-[var(--spacing-1,1px)] text-[length:var(--font-size-label-xs)] leading-[var(--line-height-label-xs)] tracking-[var(--letter-spacing-label-xs)]",
  sm: "px-[var(--spacing-6,6px)] py-[var(--spacing-2,2px)] text-[length:var(--font-size-label-sm)] leading-[var(--line-height-label-sm)] tracking-[var(--letter-spacing-label-sm)]",
  md: "px-[var(--spacing-8,8px)] py-[var(--spacing-2,2px)] text-[length:var(--font-size-label-md)] leading-[var(--line-height-label-md)] tracking-[var(--letter-spacing-label-md)]",
};

const variantStyles: Record<BadgeVariant, { bg: string; color: string }> = {
  accent:      { bg: "var(--color-accent-neutral)",              color: "var(--color-object-staticInverse-boldest)" },
  positive:    { bg: "var(--color-feedback-positive-normal)",    color: "var(--color-object-staticInverse-boldest)" },
  destructive: { bg: "var(--color-feedback-destructive-normal)", color: "var(--color-object-staticInverse-boldest)" },
  notifying:   { bg: "var(--color-feedback-notifying-normal)",   color: "var(--color-object-staticInverse-boldest)" },
  neutral:     { bg: "var(--color-fill-subtler)",                color: "var(--color-object-normal)" },
};

export function Badge({
  children,
  size = "xs",
  variant = "accent",
  className = "",
}: BadgeProps) {
  const { bg, color } = variantStyles[variant];

  return (
    <span
      className={`inline-flex items-center justify-center rounded-[var(--radius-4,4px)] font-[family-name:var(--font-family-pretendard)] font-[var(--font-weight-label-normal)] whitespace-nowrap ${sizeStyles[size]} ${className}`}
      style={{ backgroundColor: bg, color }}
    >
      {children}
    </span>
  );
}

export default Badge;
