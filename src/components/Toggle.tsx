/**
 * Toggle 컴포넌트
 * Figma: toggle (node: 40:26754)
 *
 * 부울 형식으로 켜지거나 꺼진 상태를 전환할 수 있는 컴포넌트입니다.
 * 접근성을 위해 role="switch" 및 aria-checked를 사용합니다.
 */

import React from "react";

export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** 스크린 리더용 레이블 */
  label?: string;
  /** 레이블을 시각적으로 표시할지 여부 */
  showLabel?: boolean;
  id?: string;
  className?: string;
}

export function Toggle({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  label,
  showLabel = false,
  id,
  className = "",
}: ToggleProps) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internal;

  function handleClick() {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleClick();
    }
  }

  return (
    <div className={`inline-flex items-center gap-[var(--spacing-8,8px)] ${className}`}>
      {/* track */}
      <button
        id={id}
        role="switch"
        type="button"
        aria-checked={isOn}
        aria-label={!showLabel ? label : undefined}
        aria-labelledby={showLabel && label ? `${id}-label` : undefined}
        disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={[
          "relative inline-flex items-center p-[var(--spacing-2,2px)] rounded-[var(--radius-full,9999px)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-interaction-focus)]",
          "w-[52px] h-[28px]",
          isOn
            ? "bg-[var(--color-accent-neutral)]"
            : "bg-[var(--color-fill-subtler)]",
          disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
        ].join(" ")}
      >
        {/* handle */}
        <span
          className={[
            "inline-block w-[24px] h-[24px] rounded-full bg-[var(--color-surface-static-standard)] shadow-[var(--shadow-embossed)] transition-transform",
            isOn ? "translate-x-[24px]" : "translate-x-0",
          ].join(" ")}
        />
      </button>

      {/* 시각적 레이블 */}
      {showLabel && label && (
        <span
          id={`${id}-label`}
          className="font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-label-md)] leading-[var(--line-height-label-md)] tracking-[var(--letter-spacing-label-md)] font-[var(--font-weight-label-normal)] text-[var(--color-object-normal)] select-none"
        >
          {label}
        </span>
      )}
    </div>
  );
}

export default Toggle;
