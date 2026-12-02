화면 맨 위에 고정되는 상단 바입니다. `variant`로 PC 헤더와 모바일 상단 바 여러 종류를 골라 씁니다.

## 언제 쓰나요

- 앱 셸의 맨 위에 하나만 둡니다. 어떤 화면인지에 따라 `variant`를 바꿉니다.
- PC는 `"pc-main"`(로그인)이나 `"pc-guest"`(비로그인)를 씁니다.
- 모바일 첫 화면은 `"main"`(로그인)이나 `"guest"`(비로그인)를 씁니다. 모바일 사이드바를 열면 `"guest-menu"`로 바꿉니다.
- 하위 화면은 `"depth-2"`, `"three-button"`, `"text-button"`, `"editor"`를 쓰고 모두 뒤로가기와 `title`이 있습니다.
- 그 외에 검색 입력은 `"search"`, 채팅방은 `"dm"`, 이미지 보기는 `"image-viewer"`입니다.

## 변형

- `"pc-main"`: 검색, 알림, 프로필 아이콘입니다. `onUpload`를 넘겨야 업로드 버튼이 보이고 글자는 `uploadLabel`(기본 "그림 올리기")입니다.
- `"pc-guest"`, `"guest"`, `"guest-menu"`: `onLogin`에 연결되는 가입 버튼이 있습니다. `"guest"`는 `onMenu`로 햄버거, `"guest-menu"`는 `onClose`로 닫기 버튼입니다.
- `"main"`, `"depth-2"`: `onSearch`, `onBell`, `onProfile`과 `hasNotification`, `profileImageUrl`을 씁니다.
- `"three-button"`: `rightActions`에 노드를 최대 3개 넘깁니다. 보통 `IconButton`입니다.
- `"text-button"`, `"editor"`: 오른쪽 `rightLabel`과 `onRightLabelClick`을 씁니다. `"editor"`는 제목 옆 화살표(`onTitleMenuClick`)가 더 있고 `rightLabelDisabled`는 `"text-button"`에서만 반영됩니다.
- `"search"`: `searchValue`, `onSearchChange`, `searchPlaceholder`, `onSearchClear`를 씁니다.
- `"dm"`: `dmName`, `dmUsername`, `dmProfileImageUrl`, `onDMReport`, `onDMExit`를 씁니다.
- `"image-viewer"`: 닫기가 있고 `onDownload`를 넘기면 다운로드 버튼이 생깁니다.

## 예시

```jsx
const { Gnb } = window.GrimityDS;

function PcHeader() {
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", position: "relative", transform: "translateZ(0)", height: 60, background: "var(--surface-base)" }}>
      <Gnb variant="pc-main" onUpload={() => {}} hasNotification onSearch={() => {}} onBell={() => {}} onProfile={() => {}} />
    </div>
  );
}
```

## 주의

- 바는 `position: fixed`로 위, 왼쪽, 오른쪽에 붙습니다. 미리보기 영역에 가두려면 부모에 `transform`을 주세요. 본문은 바 높이(PC 60px, 모바일 52px)만큼 띄워야 합니다.
- 로고를 누르면 홈으로 이동하지만 이 시스템에서는 이동하지 않습니다.
- 앱 코드에서는 `GNB`이고 이 시스템에서는 `Gnb`입니다.
