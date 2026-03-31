/**
 * Button 컴포넌트
 * Figma: button/block/basic (node: 40:26938)
 *
 * primary   — accent/neutral 배경, 흰 텍스트 (기본 CTA)
 * secondary — 테두리+accent 텍스트, 투명 배경
 * tertiary  — 텍스트만, 테두리/배경 없음
 */

import React from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize    = "md" | "sm";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 레이블 앞(leading)에 배치되는 아이콘 */
  prefixIcon?: React.ReactNode;
  /** 레이블 뒤(trailing)에 배치되는 아이콘 */
  suffixIcon?: React.ReactNode;
  /** 로딩 상태 */
  loading?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-[var(--spacing-4,4px)] font-[family-name:var(--font-family-pretendard)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-interaction-focus)] disabled:pointer-events-none disabled:opacity-[var(--opacity-40,0.4)]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-accent-neutral)] text-[var(--color-object-staticInverse-boldest)] hover:bg-[var(--color-accent-bold)] active:bg-[var(--color-accent-bolder)]",
  secondary:
    "bg-transparent border border-[var(--color-stroke-bold)] text-[var(--color-accent-normal)] hover:bg-[var(--color-accent-subtlest)] active:bg-[var(--color-accent-subtler)]",
  tertiary:
    "bg-transparent text-[var(--color-object-normal)] hover:bg-[var(--color-fill-subtlest)] active:bg-[var(--color-fill-subtler)]",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-10 px-[var(--spacing-20,20px)] py-[var(--spacing-10,10px)] rounded-[var(--radius-6,6px)] text-[length:var(--font-size-label-lg)] leading-[var(--line-height-label-lg)] tracking-[var(--letter-spacing-label-lg)] font-[var(--font-weight-label-bold)]",
  sm: "h-8 px-[var(--spacing-12,12px)] py-[var(--spacing-6,6px)] rounded-[var(--radius-6,6px)] text-[length:var(--font-size-label-md)] leading-[var(--line-height-label-md)] tracking-[var(--letter-spacing-label-md)] font-[var(--font-weight-label-bold)]",
};

export function Button({
  variant = "primary",
  size = "md",
  prefixIcon,
  suffixIcon,
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {prefixIcon && (
        <span className="shrink-0" aria-hidden="true">
          {prefixIcon}
        </span>
      )}
      {loading ? (
        <span className="shrink-0 animate-spin" aria-hidden="true">⟳</span>
      ) : null}
      {children}
      {suffixIcon && (
        <span className="shrink-0" aria-hidden="true">
          {suffixIcon}
        </span>
      )}
    </button>
  );
}

export default Button;
