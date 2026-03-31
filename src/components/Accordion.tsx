/**
 * Accordion 컴포넌트
 * Figma: accordion (node: 40:117029)
 *
 * 추가적인 정보를 숨기거나 펼쳐서 보여줄 수 있는 컴포넌트입니다.
 * 사용자가 원하는 시점에 정보를 열람하거나 닫을 수 있도록 하며,
 * 화면 공간을 효율적으로 관리하는 데 도움을 줍니다.
 */

import React from "react";

export type AccordionSize = "md" | "sm";

export interface AccordionProps {
  /** 아코디언 제목 */
  title: string;
  /** 펼쳐질 내용 */
  children: React.ReactNode;
  /** 크기: md (15px label) | sm (13px label) */
  size?: AccordionSize;
  /** 비활성 상태 */
  disabled?: boolean;
  /** 제목 왼쪽 prefix 아이콘 슬롯 */
  prefixIcon?: React.ReactNode;
  /** 제어 모드: 열림 여부 */
  open?: boolean;
  /** 비제어 모드: 초기 열림 여부 */
  defaultOpen?: boolean;
  /** 열림 상태 변경 콜백 */
  onOpenChange?: (open: boolean) => void;
  id?: string;
  className?: string;
}

export function Accordion({
  title,
  children,
  size = "md",
  disabled = false,
  prefixIcon,
  open,
  defaultOpen = false,
  onOpenChange,
  id,
  className = "",
}: AccordionProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internal;

  function toggle() {
    if (disabled) return;
    const next = !isOpen;
    if (!isControlled) setInternal(next);
    onOpenChange?.(next);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  }

  const triggerId = id ? `${id}-trigger` : undefined;
  const panelId  = id ? `${id}-panel`   : undefined;

  const titleClass =
    size === "sm"
      ? "font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-label-sm)] leading-[var(--line-height-label-sm)] tracking-[var(--letter-spacing-label-sm)] font-[var(--font-weight-label-normal)] text-[var(--color-object-bolder)]"
      : "font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-label-md)] leading-[var(--line-height-label-md)] tracking-[var(--letter-spacing-label-md)] font-[var(--font-weight-label-normal)] text-[var(--color-object-bolder)]";

  return (
    <div
      className={[
        "flex flex-col w-full",
        isOpen ? "gap-[var(--spacing-8,8px)]" : "gap-0",
        disabled ? "opacity-40 pointer-events-none" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* 트리거 */}
      <div
        id={triggerId}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-disabled={disabled || undefined}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        className={[
          "relative flex items-center gap-[var(--spacing-16,16px)] px-[var(--spacing-16,16px)] py-[var(--spacing-4,4px)] rounded-[var(--radius-4,4px)] cursor-pointer select-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-interaction-focus)]",
          "group",
        ].join(" ")}
      >
        {/* 인터랙션 레이어 */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[var(--radius-4,4px)] bg-[var(--color-interaction-subtle,#b7b8c3)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        />

        {/* labelContainer */}
        <span className="relative flex flex-1 items-center gap-[var(--spacing-8,8px)] min-w-0">
          {prefixIcon && (
            <span className="shrink-0 flex items-center text-[var(--color-object-normal)]">
              {prefixIcon}
            </span>
          )}
          <span className={`flex-1 min-w-0 ${titleClass}`}>{title}</span>
        </span>

        {/* 체브론 아이콘 (18 × 18) */}
        <span className="relative shrink-0 flex items-center justify-center w-[18px] h-[18px] text-[var(--color-object-normal)] transition-transform">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 200ms" }}
          >
            <path
              d="M4.5 6.75L9 11.25L13.5 6.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {/* 콘텐츠 패널 */}
      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          className="px-[var(--spacing-16,16px)] font-[family-name:var(--font-family-pretendard)] text-[length:var(--font-size-body-xs,14px)] leading-[var(--line-height-body-xs,22.4px)] tracking-[var(--letter-spacing-body-xs,0.07px)] font-[var(--font-weight-body-normal)] text-[var(--color-object-bold)]"
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default Accordion;
