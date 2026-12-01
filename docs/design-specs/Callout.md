---
component: Callout
category: Callout
status: new
design: https://claude.ai/design/p/grimity-callout-test
figma:
---

# Callout

## 개요

본문 사이에 안내 문장을 눈에 띄게 보여 주는 정보 상자다. 업로드 규칙이나 이용 안내처럼 사용자가 읽고 지나가는 정보에 쓴다.

사용자 동작에 대한 결과를 잠깐 알리는 데는 쓰지 않는다. 그때는 `Toast`를 쓴다.

## 재사용할 컴포넌트

| 컴포넌트 | 쓰는 위치 |
|---|---|
| `Icon` | 왼쪽 안내 아이콘. `info-circle` |

## 구성

| 부위 | 크기 | 색 |
|---|---|---|
| 컨테이너 | 폭은 부모를 채움. 높이는 내용에 맞춤 | 배경 `surface/gray-subtlest`, 테두리 1px `border/gray-subtler` |
| 아이콘 | 20px | `icon/gray-normal` |
| 제목 (선택) | `Label 3` | `text/gray-bold` |
| 설명 | `Body 2 R` | `text/gray-normal` |

## Props

| 이름 | 타입 | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `title` | `string` | | 아니요 | 설명 위에 보이는 제목. 없으면 설명만 보인다 |
| `children` | `ReactNode` | | 예 | 설명 |
| `className` | `string` | | 아니요 | 바깥 여백 같은 배치 조정 |

## Variant와 size

해당 없음.

## 상태

| 상태 | 모양 | 클릭과 키보드 입력 | 포커스 |
|---|---|---|---|
| default | 구성 표의 색 그대로. 커서 기본 | 받지 않음 | 받지 않음 |

상태 조합: 해당 없음. 상호작용이 없는 정보 상자라 hover, pressed, focus, disabled 상태가 없다.

## 스타일 토큰

| 부위 | 속성 | 토큰 |
|---|---|---|
| 컨테이너 | 배경 | `surface/gray-subtlest` |
| 컨테이너 | 테두리 | `border/gray-subtler` |
| 컨테이너 | 모서리 | `radius md` |
| 컨테이너 | 안쪽 여백 | 위아래 `spacing 12`, 좌우 `spacing 16` |
| 아이콘과 글 영역 | 간격 | `spacing 8` |
| 제목과 설명 | 간격 | `spacing 4` |
| 아이콘 | 색 | `icon/gray-normal` |
| 제목 | 글자 | `Label 3`, `text/gray-bold` |
| 설명 | 글자 | `Body 2 R`, `text/gray-normal` |

아이콘은 글 영역의 첫 줄 높이에 맞춰 위쪽에 정렬한다.

## 반응형

해당 없음. 모든 브레이크포인트에서 같다.

## 다크 모드

토큰 그대로.

## 상호작용과 접근성

- 키보드: 포커스를 받지 않는다.
- 포커스: 해당 없음.
- 스크린 리더: 제목과 설명을 순서대로 읽는다. 아이콘은 장식이라 읽지 않는다.
- 움직임: 없음.

## 문구

- 고정 문구: 없음. 제목과 설명은 쓰는 쪽에서 넘긴다.
- 넘칠 때: 줄바꿈. 설명이 길면 여러 줄로 보인다.

## Storybook story

| story | 보여 주는 상태 | 예시 값 |
|---|---|---|
| `Default` | 설명만 | 설명 "업로드한 그림은 검토 후 공개됩니다." |
| `WithTitle` | 제목과 설명 | 제목 "업로드 안내", 설명 "업로드한 그림은 검토 후 공개됩니다." |
| `LongText` | 여러 줄 설명 | 제목 "이용 안내", 설명 "다른 사람의 그림을 허락 없이 올리면 게시물이 삭제될 수 있습니다. 반복되면 계정 이용이 제한됩니다. 자세한 내용은 이용약관을 확인해 주세요." |

## 범위 밖

- 닫기 버튼은 없다.
- 색 variant는 없다.

## 미정 사항

- 해당 없음
