---
component: SolidButton
category: Button
status: new
design: https://claude.ai/...
figma:
---

# SolidButton

## 개요

배경을 채운 버튼이다. 한 화면 영역에서 가장 중요한 동작 하나에 쓴다.

보조 동작에는 `OutlinedButton`을 쓴다. 글자만 있는 가벼운 동작에는 `TextButton`을 쓴다.

## 재사용할 컴포넌트

해당 없음. 아이콘은 쓰는 쪽이 `Icon`으로 만들어 넘긴다.

size 이름은 `OutlinedButton`, `TextButton`과 같다. 포커스, disabled, loading 규칙은 `IconButton`까지 네 버튼이 같다.

## 구성

| 부위 | 크기 | 색 |
|---|---|---|
| 컨테이너 | size별 높이 52px, 42px, 32px | `surface/inverse` |
| 왼쪽 아이콘 (선택) | 쓰는 쪽이 정함 | 쓰는 쪽이 정함. `Icon`에 색을 넘기지 않으면 레이블 색을 따른다 |
| 레이블 | size별 `Label 1`, `Label 3`, `Label 5` | `text/inverse` |
| 오른쪽 아이콘 (선택) | 쓰는 쪽이 정함 | 쓰는 쪽이 정함. `Icon`에 색을 넘기지 않으면 레이블 색을 따른다 |
| 스피너 (`loading`일 때만) | 지름 16px, `small`은 14px. 테두리 2px | 레이블 색. 위쪽 테두리는 투명 |

## Props

| 이름 | 타입 | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `size` | `"large" \| "regular" \| "small"` | `"regular"` | 아니요 | 높이, 여백, 글자 크기 |
| `children` | `ReactNode` | | 아니요 | 레이블 |
| `iconLeft` | `ReactNode` | | 아니요 | 레이블 왼쪽 아이콘 |
| `iconRight` | `ReactNode` | | 아니요 | 레이블 오른쪽 아이콘 |
| `iconOnly` | `ReactNode` | | 아니요 | 아이콘만 있는 버튼. 있으면 레이블과 좌우 아이콘을 그리지 않는다 |
| `disabled` | `boolean` | `false` | 아니요 | 비활성 |
| `loading` | `boolean` | `false` | 아니요 | 진행 중 |
| `onClick` | `(e: MouseEvent) => void` | | 아니요 | 클릭했을 때 |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | 아니요 | form 안에서의 동작 |
| `aria-label` | `string` | | `iconOnly`일 때 예 | 스크린 리더가 읽는 이름 |
| `className` | `string` | | 아니요 | 폭 같은 배치 조정 |

## Variant와 size

| 이름 | 언제 쓰는지 | 달라지는 값 |
|---|---|---|
| `large` | 페이지나 시트 하단의 주요 동작 | 높이 52px, 좌우 여백 `spacing 20`, `Label 1` |
| `regular` | 일반 동작 | 높이 42px, 좌우 여백 `spacing 16`, `Label 3` |
| `small` | 카드나 목록 안의 동작 | 높이 32px, 좌우 여백 `spacing 12`, `Label 5` |

`iconOnly`이면 폭이 높이와 같고 좌우 여백이 0이다. `className`으로 폭을 넓히면 내용은 가운데에 놓인다.

## 상태

| 상태 | 모양 | 클릭과 키보드 입력 | 포커스 |
|---|---|---|---|
| default | 배경 `surface/inverse`, 글자 `text/inverse`, 손가락 커서 | 받음 | 받음 |
| hover | 불투명도 0.85 | 받음 | 받음 |
| pressed | 불투명도 0.75 | 받음 | 받음 |
| focus | 키보드 포커스일 때 2px 외곽선 `border/gray-normal`, 버튼과 2px 간격. 외곽선은 버튼 모서리를 따라 둥글다 | 받음 | 받음 |
| disabled | 배경 `surface/gray-subtle`, 글자 `text/gray-subtler`, 커서 not-allowed. hover와 pressed 변화 없음 | 받지 않음 | 받지 않음 |
| loading | 레이블 왼쪽에 스피너. 배경과 글자는 default와 같음. 포인터를 받지 않아 hover, pressed, 손가락 커서가 없음 | 포인터 클릭은 받지 않음. 키보드 입력은 받음 | 받음 |

상태 조합:

- `disabled`와 `loading`이 함께 켜지면 disabled 모양에 스피너를 함께 보인다.
- `loading`이고 `iconLeft`가 있으면 스피너, 아이콘, 레이블 순서로 모두 보인다. 간격은 모두 `spacing 6`이다.
- `loading`이고 `iconOnly`가 있을 때의 모양은 미정 사항에 있다.

## 스타일 토큰

| 부위 | 속성 | 토큰 |
|---|---|---|
| 컨테이너 | 배경 | `surface/inverse` |
| 컨테이너 | 모서리 | `radius sm` |
| 레이블 | 색 | `text/inverse` |
| 레이블 | 글자 | size별 `Label 1`, `Label 3`, `Label 5` |
| 컨테이너 | 좌우 여백 | size별 `spacing 20`, `spacing 16`, `spacing 12` |
| 컨테이너 | 높이 | 52px, 42px, 32px. 토큰 없음 |
| 스피너, 아이콘, 레이블 | 간격 | `spacing 6` |
| 외곽선 | 색 | `border/gray-normal` |

## 반응형

해당 없음. 화면 폭에 따라 size를 바꾸려면 쓰는 쪽에서 `size`를 고른다.

## 다크 모드

토큰 그대로. 다크 모드에서 배경은 흰색, 글자는 짙은 회색이 되고 스피너는 레이블 색을 따른다.

## 상호작용과 접근성

- 키보드: 기본 `button` 요소라서 Tab으로 이동하고 Enter와 Space로 누른다.
- 포커스: 키보드 포커스에만 외곽선을 보인다. 마우스 클릭에는 보이지 않는다.
- 스크린 리더: 레이블을 읽는다. `iconOnly`이면 `aria-label`을 읽는다. disabled는 비활성으로 읽는다. loading은 따로 읽지 않는다.
- 움직임: 배경색과 글자색은 0.15초 동안 바뀐다. 불투명도는 바로 바뀐다. 스피너는 0.6초에 한 바퀴 돈다. 사용자가 움직임 줄이기를 켜면 1.6초에 한 바퀴 돈다.

## 문구

- 고정 문구: 없음. 레이블은 쓰는 쪽에서 넘긴다.
- 넘칠 때: 넘침. 줄을 바꾸지 않고 자르지도 않는다. 레이블은 버튼 폭 안에 들어가는 길이로 쓴다.

## Storybook story

| story | 보여 주는 상태 | 예시 값 |
|---|---|---|
| `Default` | `regular`, 레이블만 | 레이블 "Button" |
| `Large` | `large` | 레이블 "Large Button" |
| `Small` | `small` | 레이블 "Small Button" |
| `Disabled` | `disabled` | 레이블 "Disabled" |
| `Loading` | `loading` | 레이블 "Loading" |
| `WithIconLeft` | 왼쪽 아이콘과 레이블 | 레이블 "Button", `Icon` `plus` 16px |
| `IconOnly` | 아이콘만 | `Icon` `plus` 16px, `aria-label` "Add" |

## 범위 밖

- 색 variant는 없다. 다른 색이 필요하면 `OutlinedButton`이나 `TextButton`을 쓴다.

## 미정 사항

- `loading` 중에 키보드 Enter와 Space 입력을 막을지 정하지 않았다. 지금은 포인터 클릭만 막는다.
- `loading` 상태를 스크린 리더에 알릴지 정하지 않았다.
- `iconOnly`와 `loading`이 함께 켜질 때의 모양을 정하지 않았다. 지금은 스피너와 아이콘을 함께 그린다.
