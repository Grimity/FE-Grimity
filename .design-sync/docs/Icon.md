SVG 스프라이트에서 아이콘 하나를 그리는 컴포넌트입니다. 이름으로 고르고 크기와 색을 정합니다.

## 언제 쓰나요

- 버튼, 메뉴, 목록 옆에 붙는 모든 아이콘에 씁니다. 다른 컴포넌트의 `iconLeft`, `icon` 같은 prop에도 `<Icon name="plus" size={16} />`를 넘깁니다.
- 아이콘만 있는 버튼은 `IconButton`을 쓰세요. 접근성 이름이 필요하면 버튼에 `aria-label`을 주세요.
- 아래에서 용도에 맞는 이름을 찾으세요. 없는 이름은 그려지지 않습니다.

## 변형

- `name`: 필수입니다. 아래 목록에서 고릅니다.
- `size`: `2`, `12`, `16`, `20`, `24`, `32`, `40`, `64` 중 하나입니다. 기본은 `24`입니다.
- `color`: 생략하면 부모의 글자색을 따릅니다. 값은 `"gray-bold"`, `"gray-normal"`, `"gray-subtle"`, `"gray-subtler"`, `"primary-normal"`, `"white"`, `"inverse"`처럼 고릅니다. 전체 목록은 아래 타입에 있습니다.
- `aria-label`: 넘기면 이미지로 읽힙니다. 넘기지 않으면 장식으로 숨겨집니다.

### 이름 모음

- 방향과 이동: `chevron-up`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-double-left`, `chevron-double-right`, `arrow-to-top-left`, `arrow-to-top-right`, `arrow-to-down-left`, `arrow-to-down-right`, `reply`, `forward`, `sort-horizontal`, `in`, `out`, `down`. `chevron-*`, `plus`, `minus`, `x`에는 `-thick` 두꺼운 짝이 있습니다.
- 내비게이션: `home`, `board`, `message`, `following`, `paint`, `palette`, `hamburger`, `magnifer`, `bell`
- 동작: `plus`, `minus`, `x`, `check`, `pen`, `pen-1`, `trash-bin-trash`, `undo`, `redo`, `share`, `link`, `settings`, `dotmenu`, `dotmenu-vertical`, `camera`, `folder-edit`, `gallery-edit`
- 반응과 보관: `heart`, `like`, `dislike`, `bookmark`, `eye`, `eye-off`, `chat-round`, `inbox`, `siren-rounded`. `heart`, `like`, `dislike`, `bookmark`, `bell`, `siren-rounded`에는 채운 `-fill` 짝이 있습니다.
- 상태: `check-circle`, `add-circle`, `close-circle`, `minus-circle`, `info-circle`, `question-circle`, `danger-circle`, `danger-triangle`. 체크 상자 모양은 `check-square`, `add-square`, `close-square`이고 채운 모양은 `-fill`을 붙입니다.
- 글쓰기 도구: `bold`, `italic`, `underline`, `strikeout`, `head`, `fontbg`, `fontcolor`, `keyboard`, `dot`
- 콘텐츠: `gallery`, `gallery-wide`, `person`, `profile`
- 소셜과 외부 서비스: `google`, `apple`, `kakao`, `kakaotalk`, `xtwitter`, `facebook`, `instagram`, `thread`, `pixiv`, `youtube`, `email`
- 로고: `logo`, `logo-g`, `logo-g-square`, `logo-g-circle`
- 순위: `rank-1`, `rank-2`, `rank-3`, `rank-4`
- 일러스트: `illust-upload-success`, `illust-result-null`, `illust-user`, `illust-alarm`, `illust-replay`, `illust`, `illust-success`, `illust-warning`

## 예시

```jsx
const { SolidButton, Icon } = window.GrimityDS;

function CreateButton() {
  return (
    <SolidButton size="regular" iconLeft={<Icon name="plus" size={16} />}>
      그림 올리기
    </SolidButton>
  );
}
```

```jsx
const { Icon } = window.GrimityDS;

function StatusRow() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)", fontFamily: "var(--font-family-primary)", color: "var(--text-gray-bold)", fontSize: "var(--font-size-sm)", lineHeight: "var(--line-height-sm)" }}>
      <Icon name="check-circle-fill" size={20} color="primary-normal" />
      <span>저장했어요</span>
      <Icon name="heart-fill" size={16} aria-label="좋아요" />
    </div>
  );
}
```

## 주의

- 일러스트는 `Empty`의 `iconName`으로 쓰는 것이 기본입니다. `Empty`가 크기를 정해 줍니다.
- `color`의 `graphic-primary`, `graphic-bold`, `graphic-normal`, `graphic-subtle`, `graphic-subtler`는 `--graphic-*` 색을 씁니다. 차트나 일러스트처럼 글자가 아닌 그래픽 요소에 쓰세요.
