사용자 프로필 사진을 동그랗게 보여 주는 컴포넌트입니다. 사진이 없으면 그리미티 로고 글리프가 대신 나옵니다.

## 언제 쓰나요

- 댓글, 채팅, 프로필 머리처럼 사람을 나타내는 작은 원형 이미지에 씁니다.
- 닉네임까지 한 줄로 보이려면 `UserItem`이나 `UserInfo`를 쓰세요.
- 사각형이나 배너 이미지는 `Thumbnail`을 쓰세요.

## 변형

- `src`: 이미지 주소입니다. 있으면 `type`과 상관없이 사진으로 그립니다.
- `type`: `src`가 없을 때의 모양입니다. `"default"`(옅은 회색 배경, 기본), `"dark"`(검정 배경)
- `"photo"`는 `src`가 있을 때 자동으로 적용됩니다. 직접 넘기지 마세요.
- `size`: `"xs"`(24px), `"sm"`(32px), `"md"`(40px, 기본), `"ml"`(48px), `"lg"`(64px), `"xl"`(80px), `"xxl"`(100px). 숫자를 넘기면 그 값이 픽셀 지름이 됩니다.
- `alt`: 접근성 이름입니다. 없으면 `아바타`로 읽힙니다.

## 예시

```jsx
const { Avatar } = window.GrimityDS;

function AvatarRow() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-12)" }}>
      <Avatar src="https://picsum.photos/id/64/400/400" alt="모모" size="lg" />
      <Avatar src="https://picsum.photos/id/65/400/400" alt="하루" size={56} />
      <Avatar size="md" />
      <Avatar type="dark" size="md" />
    </div>
  );
}
```

```jsx
const { Avatar } = window.GrimityDS;

function CommentHeader() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)", fontFamily: "var(--font-family-primary)" }}>
      <Avatar src="https://picsum.photos/id/64/400/400" alt="모모" size="sm" />
      <span style={{ fontSize: "var(--font-size-sm)", color: "var(--text-gray-bold)", lineHeight: "var(--line-height-sm)" }}>모모</span>
    </div>
  );
}
```

## 주의

- 아바타는 줄어들지 않는 고정 크기입니다. 크기는 `size`로만 바꾸세요.
