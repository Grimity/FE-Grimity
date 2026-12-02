닉네임과 하트, 조회수, 시간 같은 부가 정보를 한 줄로 보여주는 작은 정보 줄입니다. 단독으로 쓰기보다 `UserItem` 안에서 주로 쓰입니다.

## 언제 쓰나요

- 게시글 카드 아래에 닉네임, 좋아요, 조회수, 시간을 점으로 구분해 나열할 때 씁니다.
- 댓글 머리에 닉네임, 작성자 칩, 시간을 보여줄 때 씁니다.
- 프로필 아래에 팔로워와 팔로잉 수를 보여줄 때 씁니다.
- 아바타까지 포함한 한 줄 전체는 `UserItem`을 쓰세요.

## 변형

`type`의 기본값은 `"default"`입니다. 값을 보여주는 항목은 `show*` props를 켜고, 해당 값도 함께 넘겨야 나옵니다.

| `type` | 모양 | 읽는 props |
| --- | --- | --- |
| `default` | `닉네임 · 하트 · 조회수 · 시간`을 점으로 구분 | `nickname`, `showHeart`, `heartCount`, `showView`, `viewCount`, `showTime`, `timeCount` |
| `community` | `default`와 같지만 닉네임이 없고 댓글 수 항목이 있음 | `showChatting`, `chattingCount`, `showHeart`, `heartCount`, `showView`, `viewCount`, `showTime`, `timeCount` |
| `comment` | 닉네임, 선택적으로 `작성자` 칩, 시간 | `nickname`, `showTag`, `showTime`, `timeCount` |
| `follow` | `팔로워 N`, 선택적으로 `팔로잉 N` | `followerCount`, `showFollowing`, `followingCount`, `onFollowerClick`, `onFollowingClick` |

- 값은 모두 문자열로 넘깁니다. 예: `heartCount="128"`
- `follow`에서 `onFollowerClick`을 넘기면 팔로워 부분이 버튼이 됩니다. `onFollowingClick`도 같습니다.

## 예시

```jsx
const { UserInfo } = window.GrimityDS;

function PostMeta() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
      <UserInfo
        nickname="그리미"
        showHeart
        heartCount="128"
        showView
        viewCount="1.2k"
        showTime
        timeCount="3시간 전"
      />
      <UserInfo type="follow" followerCount="1.2k" showFollowing followingCount="45" />
    </div>
  );
}
```

## 주의

- `community` 타입은 `nickname`을 그리지 않습니다.
- 값이 비어 있으면 `show*`를 켜도 그 항목은 나오지 않습니다.
