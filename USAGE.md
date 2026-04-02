# @aquaman122/design-system 사용 가이드

네일사이트 디자인 시스템 — 색상·타이포그래피·간격 토큰, 디자인 가이드라인, React 컴포넌트를 제공하는 라이브러리입니다.

---

## 설치

### 로컬 패키지 참조 (로컬 레포지토리 사용 시)

```bash
# 소비 프로젝트 루트에서 실행
npm install ../aquaman122-design-system
# 또는 절대 경로
npm install /path/to/aquaman122-design-system
```

`package.json`에 아래처럼 등록됩니다.

```json
{
  "dependencies": {
    "@aquaman122/design-system": "file:../aquaman122-design-system"
  }
}
```

### npm 레지스트리 배포 후 (선택)

```bash
npm install @aquaman122/design-system
```

---

## 빌드 (라이브러리 측)

소비 프로젝트에서 사용하기 전에 라이브러리를 먼저 빌드해야 합니다.

```bash
cd aquaman122-design-system
npm install
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

---

## Peer Dependencies

React 18 이상이 소비 프로젝트에 설치되어 있어야 합니다.

```bash
npm install react react-dom
```

---

## CSS 변수 로드

모든 디자인 토큰은 CSS 커스텀 프로퍼티로 제공됩니다. **프로젝트 진입점(main entry)에서 한 번 import**합니다.

```ts
// main.ts / _app.tsx / layout.tsx 등
import "@aquaman122/design-system/css";
```

이 import는 다음을 처리합니다.

- Pretendard Variable 웹폰트 로드 (CDN)
- `:root` 에 모든 색상·타이포·간격·그림자 CSS 변수 주입
- `@media (prefers-color-scheme: dark)` + `[data-theme="dark"]` 다크 모드 변수 자동 적용

### 다크 모드 전환

```tsx
// 라이트 → 다크 전환
document.documentElement.setAttribute("data-theme", "dark");

// 다크 → 라이트 전환
document.documentElement.removeAttribute("data-theme");
```

---

## React 컴포넌트

```tsx
import {
  Button,
  Callout,
  Badge,
  Divider,
  Input,
  Toggle,
  Accordion,
} from "@aquaman122/design-system/components";
```

### Button

```tsx
<Button variant="primary" size="md">저장</Button>
<Button variant="secondary" size="sm" loading>처리 중</Button>
<Button variant="tertiary" prefixIcon={<Icon />}>아이콘 버튼</Button>
<Button disabled>비활성</Button>
```

| Prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "tertiary"` | `"primary"` | 버튼 스타일 |
| `size` | `"md" \| "sm"` | `"md"` | 크기 |
| `prefixIcon` | `ReactNode` | — | 왼쪽 아이콘 |
| `suffixIcon` | `ReactNode` | — | 오른쪽 아이콘 |
| `loading` | `boolean` | `false` | 로딩 스피너 표시 |

### Callout

```tsx
<Callout kind="basic">일반 안내 메시지입니다.</Callout>
<Callout kind="feedback" variant="positive" title="저장 완료">변경사항이 저장되었습니다.</Callout>
<Callout kind="feedback" variant="destructive">삭제할 수 없습니다.</Callout>
<Callout kind="feedback" variant="notifying">점검 예정입니다.</Callout>
```

| Prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `kind` | `"basic" \| "feedback"` | `"basic"` | 콜아웃 종류 |
| `variant` | `"positive" \| "destructive" \| "notifying"` | — | feedback 전용 변형 |
| `title` | `string` | — | 선택적 제목 |

### Badge

```tsx
<Badge size="sm" variant="accent">신규</Badge>
<Badge size="xs" variant="positive">완료</Badge>
<Badge size="md" variant="destructive">오류</Badge>
<Badge size="sm" variant="notifying">대기</Badge>
<Badge size="sm" variant="neutral">기본</Badge>
```

| Prop | 타입 | 기본값 |
|---|---|---|
| `size` | `"xs" \| "sm" \| "md"` | `"sm"` |
| `variant` | `"accent" \| "positive" \| "destructive" \| "notifying" \| "neutral"` | `"accent"` |

### Divider

```tsx
<Divider />
<Divider orientation="vertical" className="h-6" />
```

| Prop | 타입 | 기본값 |
|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |

### Input

```tsx
<Input
  label="이메일"
  placeholder="example@email.com"
  hint="로그인에 사용할 이메일을 입력하세요."
  id="email"
/>

<Input
  label="비밀번호"
  type="password"
  error="비밀번호가 일치하지 않습니다."
  id="password"
/>

<Input
  prefixSlot={<SearchIcon />}
  placeholder="검색어 입력"
/>
```

| Prop | 타입 | 설명 |
|---|---|---|
| `label` | `string` | 입력 필드 레이블 |
| `hint` | `string` | 도움말 텍스트 |
| `error` | `string` | 에러 메시지 (입력 시 에러 상태 전환) |
| `prefixSlot` | `ReactNode` | 입력창 왼쪽 내부 슬롯 |
| `suffixSlot` | `ReactNode` | 입력창 오른쪽 내부 슬롯 |

`Input`은 `<input>` 표준 속성(`type`, `value`, `onChange`, `disabled` 등)을 모두 그대로 전달받습니다.

### Toggle

```tsx
// 비제어 모드
<Toggle defaultChecked onChange={(v) => console.log(v)} label="알림 수신" showLabel />

// 제어 모드
const [on, setOn] = useState(false);
<Toggle checked={on} onChange={setOn} label="다크 모드" showLabel />
```

| Prop | 타입 | 기본값 |
|---|---|---|
| `checked` | `boolean` | — (제어 모드) |
| `defaultChecked` | `boolean` | `false` |
| `onChange` | `(checked: boolean) => void` | — |
| `label` | `string` | — |
| `showLabel` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

### Accordion

```tsx
// 비제어 모드
<Accordion title="자주 묻는 질문">
  답변 내용이 이곳에 표시됩니다.
</Accordion>

// 제어 모드
const [open, setOpen] = useState(false);
<Accordion title="배송 정보" open={open} onOpenChange={setOpen}>
  배송은 영업일 기준 2~3일 소요됩니다.
</Accordion>

// 작은 크기
<Accordion title="항목" size="sm">내용</Accordion>

// prefix 아이콘
<Accordion title="설정" prefixIcon={<SettingsIcon />}>내용</Accordion>
```

| Prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `title` | `string` | — | 아코디언 제목 |
| `size` | `"md" \| "sm"` | `"md"` | 크기 |
| `open` | `boolean` | — | 제어 모드 |
| `defaultOpen` | `boolean` | `false` | 비제어 초기값 |
| `onOpenChange` | `(open: boolean) => void` | — | 열림 상태 콜백 |
| `prefixIcon` | `ReactNode` | — | 제목 왼쪽 아이콘 |
| `disabled` | `boolean` | `false` | 비활성 |

**여러 항목 조합 예시 (FAQ)**

```tsx
const items = [
  { id: "q1", title: "가입 방법은?", content: "..." },
  { id: "q2", title: "배송 기간은?", content: "..." },
];

{items.map((item) => (
  <Accordion key={item.id} id={item.id} title={item.title}>
    {item.content}
  </Accordion>
))}
```

---

## 디자인 토큰 (TypeScript)

```ts
import {
  primitiveColors,
  semanticColors,
  themeColors,
  feedbackColors,
  textStyles,
  spacing,
  radius,
  strokeWeight,
  opacity,
  shadow,
} from "@aquaman122/design-system";

// 단일 객체로 전체 접근
import tokens from "@aquaman122/design-system";

tokens.colors.semantic.object.bolder   // "#292c35"
tokens.typography.textStyles.label.md.normal.fontSize  // 15
tokens.spacing[16]                     // 16
tokens.shadow.floated.css              // "0 4px 8px ..."
```

---

## CSS 변수 직접 사용

CSS 변수는 `--` 접두사로 카테고리별로 정의됩니다.

### 색상

```css
.my-element {
  color: var(--color-object-bolder);
  background: var(--color-surface-standard);
  border-color: var(--color-stroke-alpha-subtle);
}

/* 피드백 */
.error { color: var(--color-feedback-destructive-normal); }
.success { color: var(--color-feedback-positive-normal); }

/* 테마 (accent) */
.accent { background: var(--color-accent-normal); }
```

### 타이포그래피

```css
.heading {
  font-family: var(--font-family-pretendard);
  font-size: var(--font-size-title-2);
  line-height: var(--line-height-title-2);
  letter-spacing: var(--letter-spacing-title-2);
  font-weight: var(--font-weight-title-bold);
}

.body-text {
  font-size: var(--font-size-body-md);
  line-height: var(--line-height-body-md);
  letter-spacing: var(--letter-spacing-body-md);
}
```

| 스케일 | 변수 예시 |
|---|---|
| title 1–4 | `--font-size-title-1` ~ `--font-size-title-4` |
| body 2xs / sm / md | `--font-size-body-2xs`, `--font-size-body-sm`, `--font-size-body-md` |
| label xs / sm / md / lg | `--font-size-label-xs` ~ `--font-size-label-lg` |
| syntax xs / sm / lg | `--font-size-syntax-xs`, `--font-size-syntax-sm`, `--font-size-syntax-lg` |

### 간격·반경·테두리·그림자

```css
.card {
  padding: var(--spacing-16) var(--spacing-20);
  border-radius: var(--radius-8);
  border: var(--stroke-1) solid var(--color-stroke-alpha-subtle);
  box-shadow: var(--shadow-floated);
}
```

---

## Tailwind CSS v4 연동

**Tailwind CSS v4** 기준입니다. v3 방식(`tailwind.config.ts` preset)은 더 이상 지원하지 않습니다.

### 설치 (소비 프로젝트)

```bash
npm install tailwindcss @tailwindcss/vite   # Vite 사용 시
# 또는
npm install tailwindcss @tailwindcss/postcss  # PostCSS 사용 시
```

### CSS 진입점에 import

v3처럼 JS 설정 파일 없이, **CSS 한 줄**로 디자인 시스템 전체 테마가 적용됩니다.

```css
/* src/index.css 또는 global.css */
@import "@aquaman122/design-system/tailwind";
```

이 한 줄이 처리하는 내용:

- `@import "tailwindcss"` — Tailwind base/components/utilities 주입
- Pretendard Variable 웹폰트 로드 (CDN)
- `:root` 에 모든 CSS 변수 주입 (색상·타이포·간격·그림자)
- `@media (prefers-color-scheme: dark)` + `[data-theme="dark"]` 다크 모드 자동 적용
- `@theme inline` — 모든 디자인 토큰을 Tailwind 유틸리티로 등록

### Vite 설정 예시

```ts
// vite.config.ts
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});
```

### PostCSS 설정 예시

```js
// postcss.config.mjs
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

### 소비 프로젝트에서 추가 테마 확장

디자인 시스템 테마에 프로젝트 고유 토큰을 추가하려면 import 뒤에 `@theme`을 이어 작성합니다.

```css
/* src/index.css */
@import "@aquaman122/design-system/tailwind";

@theme {
  --color-brand-primary: #ff5fa0;
  --spacing-128: 128px;
}
```

### Tailwind 클래스 예시

```tsx
/* 폰트 패밀리 */
<p className="font-pretendard">Pretendard 폰트</p>
<code className="font-d2coding">D2Coding 폰트</code>

/* 폰트 사이즈 + 행간 + 자간 (한 번에 적용) */
<h1 className="text-title-2">제목</h1>
<p className="text-body-md">본문</p>
<span className="text-label-sm">레이블</span>
<code className="text-syntax-sm">코드</code>

/* 폰트 굵기 */
<p className="font-pretendard text-body-md font-body-bold">굵은 본문</p>
<span className="text-label-md font-label-normal">일반 레이블</span>

/* 색상 — 다크모드 자동 반영 */
<div className="bg-surface-standard text-object-bolder" />
<div className="border border-stroke-subtle" />
<span className="text-accent-normal" />
<span className="text-feedback-destructive-normal" />

/* 간격 (px 단위 디자인 시스템 스케일) */
<div className="p-16 gap-8" />
<div className="px-24 py-12" />
<div className="mt-32 mb-20" />

/* 테두리 */
<div className="border-1 border-stroke-subtle" />
<div className="border-2 border-accent-normal" />

/* 반경 */
<div className="rounded-md" />   {/* 6px */}
<div className="rounded-xl" />   {/* 12px */}
<div className="rounded-full" /> {/* 9999px */}

/* 그림자 */
<div className="shadow-embossed" />
<div className="shadow-floated" />
<div className="shadow-overlay" />

/* 다크모드 variant */
<div className="bg-surface-deep dark:bg-surface-standard" />
```

### CSS 변수만 필요한 경우 (Tailwind 미사용)

```ts
// main.ts / _app.tsx / layout.tsx
import "@aquaman122/design-system/css";
```

Tailwind 없이 CSS 커스텀 프로퍼티만 주입합니다.

---

## 가이드라인 (TypeScript)

```ts
import {
  grammarGuidelines,
  feedbackMessageGuidelines,
  designConventionGuidelines,
} from "@aquaman122/design-system/guidelines";
// 또는
import { grammarGuidelines } from "@aquaman122/design-system";
```

### 문법 가이드라인

```ts
grammarGuidelines.language.korean.rule
// "기본적으로 한글을 사용해 표기합니다."

grammarGuidelines.endings.formal.rule
// "합쇼체를 기본 종결어미로 사용합니다."
```

### 피드백 메시지 가이드라인

```ts
feedbackMessageGuidelines.basicRules.order
// ["상황 설명", "영향 설명", "행동 안내"]

feedbackMessageGuidelines.types.error.examples
// [{ bad: "오류가 발생했습니다.", good: "..." }, ...]
```

### 디자인 컨벤션

```ts
designConventionGuidelines.naming.layerName.rule
// 레이어 이름 규칙

designConventionGuidelines.dialogButtonOrder.order
// ["tertiary", "secondary", "primary"]
// primary(가장 중요한 액션)는 항상 가장 오른쪽
```

---

## 패키지 Export 맵

| Import 경로 | 내용 |
|---|---|
| `@aquaman122/design-system` | 전체 토큰 + 가이드라인 |
| `@aquaman122/design-system/css` | CSS 커스텀 프로퍼티만 (Tailwind 미사용) |
| `@aquaman122/design-system/tailwind` | Tailwind v4 전체 설정 CSS (권장) |
| `@aquaman122/design-system/tokens` | 토큰만 (컴포넌트 제외) |
| `@aquaman122/design-system/guidelines` | 가이드라인만 |
| `@aquaman122/design-system/components` | React 컴포넌트만 |

---

## TypeScript 설정 요건

소비 프로젝트의 `tsconfig.json`에 `moduleResolution`이 `bundler` 또는 `node16` 이상이어야 합니다.

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "jsx": "react-jsx"
  }
}
```
