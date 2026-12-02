## Grimity 디자인 시스템으로 화면 만들기

Grimity는 그림 커뮤니티 서비스입니다. 이 디자인 시스템의 컴포넌트는 Grimity 웹 앱의 `src/components/common`에서 빌드한 실제 React 컴포넌트입니다. 모든 컴포넌트는 `window.GrimityDS`에 있습니다.

### 준비

- Provider로 감쌀 필요가 없습니다. 스타일시트와 번들을 불러오면 컴포넌트를 바로 쓸 수 있습니다.
- 기본 테마는 라이트입니다. 다크 테마를 쓰려면 `<html>`에 `data-theme="dark"`를 붙이세요. 색과 그림자 토큰이 함께 바뀝니다.
- 번들이 아이콘 스프라이트를 문서에 직접 넣습니다. `<Icon name="plus" size={16} />`처럼 쓰세요. `size`는 2, 12, 16, 20, 24, 32, 40, 64 중 하나입니다.
- 링크는 일반 `<a href>`로 그려집니다. 라우터는 항상 `/`에 있다고 응답합니다. 그래서 `Sidebar`에 `activeRoute`를 넘기지 않으면 홈이 선택된 상태로 보입니다.
- 앱 코드의 `GNB` 컴포넌트는 이 디자인 시스템에서 `Gnb`라는 이름입니다.

### 스타일 규칙

- 컴포넌트는 CSS Modules로 자기 스타일을 갖고 있습니다. 유틸리티 클래스는 없습니다. 컴포넌트의 모양은 className 대신 props로 바꾸세요.
- 직접 만드는 레이아웃에는 아래 토큰의 CSS 변수를 쓰세요. 색, 간격, 반경 값을 숫자로 직접 적지 마세요.
- 페이지 최상위 요소에 `font-family: var(--font-family-primary)`를 지정하세요. 전역 글꼴이 없어서, 지정하지 않으면 컴포넌트 밖의 글자가 세리프체로 나옵니다.
- `body`에는 `box-sizing: border-box`와 `line-height: 1`이 걸려 있습니다. 직접 쓰는 글자에는 `line-height`를 지정하세요.

### 토큰

| 종류 | CSS 변수 | 값 |
| --- | --- | --- |
| 색 | `--bg-*`, `--surface-*`, `--text-*`, `--icon-*`, `--border-*`, `--status-*`, `--graphic-*` | `tokens.css`에 라이트와 다크 값이 있습니다. |
| 간격 | `--spacing-2`부터 `--spacing-72`까지 | 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72px |
| 모서리 반경 | `--radius-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-xxl`, `-full` | 4, 8, 12, 16, 20, 24px, 알약 모양 |
| 그림자 | `--shadow-level1`, `--shadow-level2` | 다크 테마에서는 `none`입니다. |
| 글꼴 | `--font-family-primary`, `--font-size-*`, `--font-weight-*`, `--line-height-*`, `--letter-spacing-*` | 아래 타이포그래피 표를 보세요. |

자주 쓰는 색은 이렇습니다. 페이지 배경은 `--surface-base`, 진한 글자는 `--text-gray-bold`, 보조 글자는 `--text-gray-normal`, 옅은 구분선은 `--border-gray-subtler`, 브랜드 초록은 `--surface-primary-normal`, 오류는 `--status-negative`입니다.

### 타이포그래피

글자 스타일은 아래 17개만 씁니다. 굵기 400은 Regular, 500은 Medium, 600은 SemiBold, 700은 Bold입니다.

| 스타일 | 크기 | 굵기 | 줄 간격 | 자간 |
| --- | --- | --- | --- | --- |
| Title 1 | 28px | 700 | 120% | 0 |
| Title 2 | 24px | 700 | 120% | 0 |
| Title 3 | 20px | 700 | 120% | 0 |
| Subtitle 1 | 18px | 700 | 140% | 0 |
| Subtitle 2 | 16px | 700 | 140% | 0.002em |
| Subtitle 3 | 14px | 700 | 140% | 0.002em |
| Body 1 Regular | 16px | 400 | 160% | 0.002em |
| Body 1 SemiBold | 16px | 600 | 160% | 0.002em |
| Body 2 Regular | 14px | 400 | 160% | 0.002em |
| Body 2 SemiBold | 14px | 600 | 160% | 0.002em |
| Caption 1 | 12px | 400 | 140% | 0.008em |
| Label 1 | 16px | 600 | 140% | 0.002em |
| Label 2 | 16px | 500 | 140% | 0.002em |
| Label 3 | 14px | 600 | 140% | 0.002em |
| Label 4 | 14px | 500 | 140% | 0.002em |
| Label 5 | 12px | 600 | 140% | 0.008em |
| Label 6 | 12px | 500 | 140% | 0.008em |

### 더 볼 파일

- `components/index.d.ts`: 모든 컴포넌트의 props입니다. props를 넘기기 전에 읽으세요.
- `components/<Name>/README.md`: 컴포넌트 하나의 쓰임새와 예시입니다.
- `tokens.css`, `tokens.json`: 모든 토큰의 값입니다.
- `components/bundle.css`: 컴포넌트의 컴파일된 스타일입니다.

### 예시

```jsx
const { SolidButton, OutlinedButton, Chip, Icon } = window.GrimityDS;

function UploadPrompt() {
	return (
		<div style={{ fontFamily: "var(--font-family-primary)", background: "var(--surface-base)", border: "1px solid var(--border-gray-subtler)", borderRadius: "var(--radius-md)", padding: "var(--spacing-16)", display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
			<Chip variant="primary" size="md">신규</Chip>
			<p style={{ margin: 0, fontSize: "var(--font-size-md)", fontWeight: "var(--font-weight-bold)", lineHeight: "var(--line-height-md)", color: "var(--text-gray-bold)" }}>그림을 올려 보세요</p>
			<div style={{ display: "flex", gap: "var(--spacing-8)" }}>
				<OutlinedButton size="regular">나중에</OutlinedButton>
				<SolidButton size="regular" iconLeft={<Icon name="plus" size={16} />}>업로드</SolidButton>
			</div>
		</div>
	);
}
```
