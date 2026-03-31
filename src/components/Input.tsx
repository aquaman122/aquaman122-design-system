/**
 * Input 컴포넌트
 * Figma: input/field/text (node: 40:26739)
 *
 * 단일 행의 텍스트 내용을 입력할 수 있는 입력 필드입니다.
 * 사용자가 정보를 입력하거나 확인하는 기본 수단으로, 레이블/도움말/에러 상태를 지원합니다.
 */

import React from "react";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** 입력 필드 레이블 (label/sm 텍스트 스타일) */
  label?: string;
  /** 레이블 id 연결에 쓰이는 htmlFor (미입력 시 id 자동 사용) */
  htmlFor?: string;
  /** 도움말 텍스트 (body/sm 텍스트 스타일) */
  hint?: string;
  /** 에러 메시지 — 입력 시 에러 상태로 전환 */
  error?: string;
  /** prefix 슬롯 (입력창 왼쪽 내부) */
  prefixSlot?: React.ReactNode;
  /** suffix 슬롯 (입력창 오른쪽 내부) */
  suffixSlot?: React.ReactNode;
  /** 전체 wrapper className */
  className?: string;
}

export function Input({
  label,
  htmlFor,
  hint,
  error,
  prefixSlot,
  suffixSlot,
  className = "",
  id,
  disabled,
  ...inputProps
}: InputProps) {
  const inputId = id ?? htmlFor;
  const hasError = Boolean(error);

  return (
    <div className={`flex flex-col gap-[var(--spacing-6,6px)] ${className}`}>
      {/* 레이블 */}
      {label && (
        <label
          htmlFor={inputId}
          className="shrink-0 font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-label-sm)] leading-[var(--line-height-label-sm)] tracking-[var(--letter-spacing-label-sm)] font-[var(--font-weight-label-normal)] text-[var(--color-object-normal)]"
        >
          {label}
        </label>
      )}

      {/* 입력 박스 */}
      <div
        className={[
          "flex items-center gap-[var(--spacing-16,16px)] px-[var(--spacing-12,12px)] py-[var(--spacing-8,8px)] rounded-[var(--radius-6,6px)] border border-solid bg-[var(--color-surface-standard)] transition-colors",
          hasError
            ? "border-[var(--color-feedback-destructive-normal)]"
            : "border-[var(--color-stroke-alpha-subtle)]",
          disabled
            ? "opacity-40 pointer-events-none"
            : "focus-within:border-[var(--color-accent-normal)] focus-within:ring-1 focus-within:ring-[var(--color-accent-normal)]",
        ].join(" ")}
      >
        {prefixSlot && (
          <span className="shrink-0 text-[var(--color-object-assistive)]">
            {prefixSlot}
          </span>
        )}

        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={
            error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          className={[
            "flex-1 min-w-0 bg-transparent outline-none",
            "font-[family-name:var(--font-family-pretendard)]",
            "text-[length:var(--font-size-body-sm)] leading-[var(--line-height-body-sm)] tracking-[var(--letter-spacing-body-sm)]",
            "font-[var(--font-weight-body-normal)]",
            "text-[var(--color-object-boldest)]",
            "placeholder:text-[var(--color-object-assistive)]",
          ].join(" ")}
          {...inputProps}
        />

        {suffixSlot && (
          <span className="shrink-0 text-[var(--color-object-assistive)]">
            {suffixSlot}
          </span>
        )}
      </div>

      {/* 에러 / 도움말 */}
      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-body-sm)] leading-[var(--line-height-body-sm)] tracking-[var(--letter-spacing-body-sm)] font-[var(--font-weight-body-normal)] text-[var(--color-feedback-destructive-normal)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p
          id={`${inputId}-hint`}
          className="font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-body-sm)] leading-[var(--line-height-body-sm)] tracking-[var(--letter-spacing-body-sm)] font-[var(--font-weight-body-normal)] text-[var(--color-object-assistive)]"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
