연도를 넘기며 달을 고르는 12칸 달력입니다. 월 단위 기간을 고를 때 씁니다.

## 언제 쓰나요

- `DatePicker`의 월 모드 안에서 `N월` 버튼을 누르면 열리는 달력이 바로 이 컴포넌트입니다.
- `DatePicker`는 막대(기간 표시와 이전, 다음 버튼)와 그 안의 `MonthCalendar`를 함께 보여 주는 쪽입니다. `MonthCalendar`는 연도와 달 격자만 그립니다.
- 대부분의 화면은 `DatePicker mode="month"`를 쓰면 됩니다. 달력만 따로 놓아야 할 때만 `MonthCalendar`를 쓰세요.
- 선택 가능한 범위는 2025년 3월부터 오늘이 속한 달까지입니다. 범위 밖 달은 비활성입니다.

## 변형

- `selectedDate`: 필수입니다. 이 날짜의 연도로 시작하고, 같은 연도의 그 달이 선택 상태로 보입니다.
- `onSelect(date)`: 필수입니다. 달을 누르면 그 달 1일의 `Date`를 돌려줍니다.
- `onClose`: 필수입니다. 달을 고른 뒤 `onSelect` 다음에 불립니다. 달력을 감싼 팝업을 닫는 데 쓰세요.
- `variant`: `"popover"`(기본)는 메뉴 안에 들어가는 크기입니다. `"sheet"`는 아래 시트용으로 칸이 넓습니다.

## 예시

```jsx
const { MonthCalendar } = window.GrimityDS;

function MonthPopoverPreview() {
  const [date, setDate] = React.useState(new Date());
  return (
    <div style={{ width: 280, background: "var(--surface-base)", border: "1px solid var(--border-gray-subtler)", borderRadius: "var(--radius-md)" }}>
      <MonthCalendar selectedDate={date} onSelect={setDate} onClose={() => {}} />
    </div>
  );
}
```

```jsx
const { MonthCalendar } = window.GrimityDS;

function MonthSheetPreview() {
  const [date, setDate] = React.useState(new Date());
  return (
    <div style={{ width: 375 }}>
      <MonthCalendar variant="sheet" selectedDate={date} onSelect={setDate} onClose={() => {}} />
    </div>
  );
}
```

## 주의

- 연도 화살표는 2025년 아래와 올해 위로는 넘어가지 않습니다.
- 팝업이나 시트는 이 컴포넌트가 만들지 않습니다. 감싸는 쪽에서 직접 열고 닫으세요.
