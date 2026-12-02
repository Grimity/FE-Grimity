그룹이나 카테고리 이름을 편집, 삭제, 순서 변경하는 한 줄 항목입니다. 설정 화면의 정렬 목록에 씁니다.

## 언제 쓰나요

- 내 그림 그룹이나 폴더 이름을 관리하는 목록에 씁니다.
- 왼쪽 연필로 이름을 고치고, 오른쪽 빨간 버튼으로 지우고, 손잡이로 순서를 바꾸는 화면입니다.
- 단순한 설정 줄은 `ControlItem`이나 `ListItem`을 쓰세요.

## 변형

`state`의 기본값은 `"enabled"`입니다. 어떤 아이콘이 나오는지가 상태마다 다릅니다.

| `state` | 연필 | 삭제 버튼 | 순서 손잡이 | 비고 |
| --- | --- | --- | --- | --- |
| `enabled` | 없음 | 없음 | 있음 | 기본 모양 |
| `pressed` | 없음 | 없음 | 있음 | 누르거나 드래그 중인 강조 모양 |
| `delete` | 없음 | 있음 | 없음 | 삭제 모드 |
| `editDelete` | 있음 | 있음 | 없음 | 이름 편집과 삭제 모드 |
| `disabled` | 있음(흐림) | 있음(비활성) | 없음 | 편집할 수 없는 항목 |

- `title`: 항목 이름입니다. 꼭 넘겨야 합니다.
- `children`: 넘기면 `title` 대신 그려집니다. 이름을 바로 고치는 입력 필드를 넣을 때 씁니다.
- `onEdit`: 넘기면 연필이 누를 수 있는 버튼이 됩니다. `disabled` 상태에서는 연필이 버튼이 되지 않습니다.
- `onDelete`: 삭제 버튼을 눌렀을 때 호출합니다.
- `isDragging`: `true`면 `pressed`와 같은 강조 모양이 됩니다.
- `dragHandleProps`: 드래그 앤 드롭 라이브러리(`@hello-pangea/dnd`)가 주는 손잡이 props입니다. 정적인 디자인에서는 생략해도 됩니다.

## 예시

```jsx
const { GroupSettings } = window.GrimityDS;

function GroupList() {
  return (
    <div style={{ width: 360, display: "flex", flexDirection: "column", gap: "var(--spacing-8)", padding: "var(--spacing-16)", background: "var(--surface-base)" }}>
      <GroupSettings title="수채화" />
      <GroupSettings title="연습장" state="pressed" />
      <GroupSettings title="스케치" state="editDelete" onEdit={() => {}} onDelete={() => {}} />
      <GroupSettings title="전체" state="disabled" />
    </div>
  );
}
```

## 주의

- 순서 손잡이는 `enabled`와 `pressed`에서만 나옵니다. 삭제 모드(`delete`, `editDelete`)에서는 나오지 않습니다.
- 실제 앱에서는 드래그 목록 안에서 `dragHandleProps`를 넘겨야 순서가 바뀝니다. 목업에서는 필요 없습니다.
