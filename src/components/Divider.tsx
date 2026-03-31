/**
 * Divider 컴포넌트
 * Figma: divider (node: 40:3299)
 *
 * 요소/콘텐츠/섹션 사이를 구분하는 구분선입니다.
 * 화면 내 시각적 흐름을 정리하고 콘텐츠 간 관계를 명확하게 전달합니다.
 */

import React from "react";

export type DividerOrientation = "horizontal" | "vertical";

export interface DividerProps {
  orientation?: DividerOrientation;
  className?: string;
  /** aria-orientation override */
  "aria-orientation"?: DividerOrientation;
}

export function Divider({
  orientation = "horizontal",
  className = "",
  ...props
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={`w-px self-stretch bg-[var(--color-stroke-assistive)] opacity-100 shrink-0 ${className}`}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={`h-px w-full bg-[var(--color-stroke-assistive)] opacity-100 shrink-0 ${className}`}
      {...props}
    />
  );
}

export default Divider;
