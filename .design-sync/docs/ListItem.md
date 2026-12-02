메뉴, 선택지, 옵션 카드를 만드는 한 줄짜리 목록 항목입니다. `type`에 따라 모양이 크게 달라집니다.

## 언제 쓰나요

- 바텀시트나 메뉴 안의 선택지 목록에 씁니다.
- 컨트롤이 글자 왼쪽에 오는 선택지(체크박스, 라디오, 체크 표시)도 `type`으로 만듭니다.
- 글자가 왼쪽, 컨트롤이 오른쪽 끝에 오는 설정 줄은 `ControlItem`을 쓰세요.
- 사용자 프로필이 들어가는 줄은 `UserItem`을 쓰세요.

## 변형

`type`의 기본값은 `"textLg"`입니다.

| `type` | 모양 | 읽는 props |
| --- | --- | --- |
| `section` | 회색 배경의 구역 제목 줄 | `text` |
| `rightIcon` | 높이 52px, 오른쪽에 보조 글자와 화살표 | `text`, `subText`, `showSubText`, `disabled` |
| `optionCard` | 테두리 있는 52px 카드. 선택되면 초록 테두리와 체크 아이콘 | `text`, `icon`, `showIcon`, `active`, `disabled` |
| `icon` | 테두리 없는 52px 줄. 왼쪽에 아이콘 | `text`, `icon`, `showIcon`, `active`, `disabled` |
| `pickerCard` | 높이 32px의 작은 선택 칩 모양 카드 | `text`, `active`, `disabled` |
| `textLg` | 높이 52px 글자 줄. 선택되면 초록 글자와 체크 아이콘 | `text`, `active`, `negative`, `disabled` |
| `textMd` | 높이 40px 글자 줄. 나머지는 `textLg`와 같습니다. | `text`, `active`, `negative`, `disabled` |
| `checkBox` | 왼쪽에 체크박스, 오른쪽에 글자 | `text`, `active`, `disabled` |
| `radio` | 왼쪽에 라디오 버튼, 오른쪽에 글자 | `text`, `active`, `disabled` |
| `checkMark` | 왼쪽에 체크 표시, 오른쪽에 글자 | `text`, `active`, `disabled` |

- `icon`에는 `<Icon size={20} />` 같은 노드를 넘기세요.
- `negative`는 글자를 빨강으로 바꿉니다. 삭제, 신고 같은 동작에 씁니다.

## 예시

```jsx
const { ListItem, Icon } = window.GrimityDS;

function SortMenu() {
  const [sort, setSort] = React.useState("latest");
  return (
    <div style={{ width: 320, background: "var(--surface-base)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
      <ListItem type="section" text="정렬" />
      <ListItem type="textLg" text="최신순" active={sort === "latest"} onClick={() => setSort("latest")} />
      <ListItem type="textLg" text="인기순" active={sort === "popular"} onClick={() => setSort("popular")} />
      <ListItem type="textLg" text="신고하기" negative />
    </div>
  );
}
```

```jsx
const { ListItem, Icon } = window.GrimityDS;

function OptionList() {
  return (
    <div style={{ width: 320, display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
      <ListItem type="optionCard" text="그림 올리기" icon={<Icon name="gallery" size={24} />} active />
      <ListItem type="rightIcon" text="알림 설정" subText="켜짐" />
      <ListItem type="checkBox" text="약관에 동의합니다" active />
    </div>
  );
}
```

## 주의

- `section` 타입은 `onClick`과 `disabled`를 읽지 않습니다.
- `checkBox`, `radio`, `checkMark`는 `subText`와 `icon`을 읽지 않습니다.
