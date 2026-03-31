/**
 * 디자인 컨벤션 (Design Convention) 가이드라인
 * Figma: 디자인시스템 > 디자인 컨벤션 Design convention (node: 40:26263)
 *
 * 디자인 작업의 효율성을 높이고 일관성을 유지하기 위한 규칙입니다.
 * 디자인 컨벤션은 팀 구성원이 협업하면서 IT 서비스 및 프로덕트의 대한 구체적인 규칙이 적용 되지 않습니다.
 */

// ──────────────────────────────────────────────────────────────
// 1. 네이밍 컨벤션 기본 규칙
// ──────────────────────────────────────────────────────────────

/**
 * 표기법 (Notation)
 *
 * 사용 위치에 따라 아래 표기법 중 하나를 사용합니다.
 */
export const notationTypes = {
  /** 레이어 이름: 띄어쓰기 표기법 (as of 2025-10-20) */
  spacing: {
    name: "띄어쓰기 (Spacing)",
    pattern: "layer name",
    usage: "레이어 이름",
    note: "영문 사용 시 모두 소문자로 작성합니다.",
  },
  /** 파일·변수 이름: camelCase */
  camelCase: {
    name: "카멜 (camelCase)",
    pattern: "layerName",
    usage: "파일 이름, 변수명",
  },
  /** 컴포넌트·클래스 이름: PascalCase */
  pascalCase: {
    name: "파스칼 (PascalCase)",
    pattern: "LayerName",
    usage: "컴포넌트 이름, 파트너명/팀, 프로젝트 이름",
  },
  /** 파일 시스템 경로 등: snake_case */
  snakeCase: {
    name: "스네이크 (snake_case)",
    pattern: "layer_name",
    usage: "파일 시스템 경로 등 필요한 경우",
  },
  /** URL·CSS 클래스: kebab-case */
  kebabCase: {
    name: "케밥 (kebab-case)",
    pattern: "layer-name",
    usage: "URL 슬러그, CSS 클래스 이름",
  },
} as const;

/**
 * 레이어 이름 규칙
 *
 * 레이어 이름은 띄어쓰기 표기법을 사용합니다.
 * 영어 사용 시 소문자를 사용하며, 대문자로 단어를 구분하지 않습니다.
 *
 * ⚠️ 2025년 10월 20일(월) 기준으로 레이어 이름에 띄어쓰기 표기법이 새로운 규칙으로 설정되었습니다.
 *    기존 규칙은 카멜 표기법이었기 때문에 이전까지의 자료들은 카멜 표기법이 적용되어 있습니다.
 */
export const layerNameRule = {
  notation: "spacing" as const,
  principle: "레이어 이름은 띄어쓰기 표기법을 사용합니다. 영문 사용 시 모두 소문자를 사용합니다.",
  changeLog: {
    date: "2025-10-20",
    change: "카멜 표기법 → 띄어쓰기 표기법",
    note: "이전 자료들은 카멜 표기법이 적용되어 있습니다.",
  },
  examples: {
    do: ["button group", "icon button", "list item"],
    dont: ["buttonGroup", "IconButton", "ListItem"],
  },
} as const;

/**
 * 레이어 이름 외 규칙
 *
 * 레이어 이름을 제외한 파일명, 컴포넌트명, 변수명 등의 표기법 기준입니다.
 */
export const nonLayerNameRule = {
  file: { notation: "camelCase", examples: ["buttonGroup.ts", "textStyles.ts"] },
  component: { notation: "pascalCase", examples: ["ButtonGroup", "TextInput"] },
  variable: { notation: "camelCase", examples: ["primaryColor", "fontSize"] },
  project: { notation: "pascalCase", examples: ["NailSite", "aquamanDesignSystem"] },
} as const;

// ──────────────────────────────────────────────────────────────
// 2. 접두/접미어 (Prefix / Suffix)
// ──────────────────────────────────────────────────────────────

/**
 * 방향·위치를 나타내는 접두어 (Direction / Position)
 *
 * 좌우 방향:
 *   leading / trailing — 텍스트 흐름 기준 앞/뒤 (RTL 대응)
 *   left / right      — 절대 방향
 *   prefix / suffix   — 요소 기준 앞/뒤
 *
 * 상하 방향:
 *   upper / lower     — 위/아래 영역
 *   top / bottom      — 요소 상단/하단
 *   above / below     — 다른 요소보다 위/아래
 */
export const directionPrefixes = {
  horizontal: {
    leadingTrailing: { leading: "leading", trailing: "trailing", note: "텍스트 흐름 기준 (RTL 환경 대응 권장)" },
    leftRight: { left: "left", right: "right" },
    prefixSuffix: { prefix: "prefix", suffix: "suffix" },
  },
  vertical: {
    upperLower: { upper: "upper", lower: "lower" },
    topBottom: { top: "top", bottom: "bottom" },
    aboveBelow: { above: "above", below: "below" },
  },
} as const;

/**
 * 부가 의미를 나타내는 접두어 (Supplementary)
 *
 * extra     — 추가적인, 별도로 제공되는
 * additional — 더해진, 보조적인
 * optional  — 선택 가능한
 */
export const supplementaryPrefixes = {
  extra: "extra",
  additional: "additional",
  optional: "optional",
} as const;

/**
 * 크기·중요도 순서 접두어 (Importance Order)
 *
 * 1순위 → primary
 * 2순위 → secondary
 * 3순위 → tertiary
 */
export const importancePrefixes = {
  1: "primary",
  2: "secondary",
  3: "tertiary",
} as const;

export type ImportanceLevel = keyof typeof importancePrefixes;

/**
 * 대안·대체를 나타내는 접두어 (Alternative)
 */
export const alternativePrefixes = {
  alt: "alt",
  alter: "alter",
  alternative: "alternative",
  sub: "sub",
  substitute: "substitute",
} as const;

// ──────────────────────────────────────────────────────────────
// 3. 아이콘 결합 규칙 (Icon Placement with Prefix/Suffix)
// ──────────────────────────────────────────────────────────────

/**
 * 방향성 아이콘 결합 규칙
 *
 * 방향성이 있는 아이콘을 가지거나 방향 의미를 나타내는 경우,
 * 방향어(prefix/suffix)는 가장 앞쪽 접두어로 옵니다.
 *
 * 예시:
 *   prefix icon  — 아이콘이 앞쪽에 배치 (leading icon)
 *   suffix icon  — 아이콘이 뒤쪽에 배치 (trailing icon)
 */
export const iconPlacementRule = {
  principle: "방향성 접두어는 아이콘 이름보다 앞에 위치합니다.",
  examples: {
    prefixIcon: "prefix icon",
    suffixIcon: "suffix icon",
  },
} as const;

// ──────────────────────────────────────────────────────────────
// 4. 다이얼로그 타이틀 규칙 (Dialog Title)
// ──────────────────────────────────────────────────────────────

/**
 * 다이얼로그 타이틀 및 버튼 순서
 *
 * 다이얼로그(모달)에서 버튼은 중요도 오름차순으로 왼쪽→오른쪽 배치합니다.
 *
 *   tertiary button → secondary button → primary button
 *   (좌/낮은 중요도)                     (우/높은 중요도)
 */
export const dialogButtonOrderRule = {
  principle: "버튼은 중요도 오름차순으로 왼쪽부터 오른쪽으로 배치합니다.",
  order: ["tertiary", "secondary", "primary"] as const,
  note: "primary(가장 중요한 액션)는 항상 가장 오른쪽에 배치합니다.",
} as const;

// ──────────────────────────────────────────────────────────────
// Export
// ──────────────────────────────────────────────────────────────

export const designConventionGuidelines = {
  notation: notationTypes,
  layerName: layerNameRule,
  nonLayerName: nonLayerNameRule,
  prefix: {
    direction: directionPrefixes,
    supplementary: supplementaryPrefixes,
    importance: importancePrefixes,
    alternative: alternativePrefixes,
  },
  iconPlacement: iconPlacementRule,
  dialogButtonOrder: dialogButtonOrderRule,
} as const;

export type DesignConventionGuidelines = typeof designConventionGuidelines;
