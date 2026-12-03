사용자 프로필 줄, 알림, 링크, 게시글 목록 줄, 댓글을 한 컴포넌트로 만드는 목록 항목입니다. `type`에 따라 모양과 읽는 props가 완전히 달라집니다.

## 언제 쓰나요

- 팔로우 목록, 검색 결과, 알림, 북마크, 커뮤니티 글 목록, 댓글 목록에 씁니다.
- 닉네임과 부가 정보만 한 줄로 보여줄 때는 `UserInfo`를 쓰세요.
- 선택지 메뉴는 `ListItem`을 쓰세요.
- 오른쪽 끝에 버튼을 두려면 `children`에 넘기세요. 예: `OutlinedButton`.

## 변형

`type`의 기본값은 `"default"`입니다. 아래 표에 없는 props는 그 타입에서 무시됩니다.

| `type` | 모양 | 읽는 props |
| --- | --- | --- |
| `default` | 아바타와 닉네임. 오른쪽에 `children` | `profileImage`, `nickname`, `children`, `onClick`, `profileRef`, `onProfileMouseEnter`, `onProfileMouseLeave` |
| `id` | 아바타, 닉네임, `@아이디`. 오른쪽에 `children` | `profileImage`, `nickname`, `userId`, `children`, `onClick`, `onProfileClick` |
| `iconId` | `id`와 같은 모양. 프로필 영역이 버튼이 되지 않음 | `profileImage`, `nickname`, `userId`, `children`, `onClick` |
| `radio` | `id` 모양에 오른쪽 라디오 버튼 | `profileImage`, `nickname`, `userId`, `selected`, `onClick` |
| `follow` | 아바타, 닉네임, 팔로워와 팔로잉 수. 오른쪽에 `children` | `profileImage`, `nickname`, `nicknameClassName`, `followerCount`, `followingCount`, `children`, `onClick` |
| `notification` | 카테고리, 메시지, 시간, 오른쪽 닫기 버튼 | `category`, `message`, `time`, `read`, `onClick`, `onClose` |
| `link` | 브랜드 아이콘, 사이트 이름, 주소 | `brandIcon`, `siteName`, `url`, `onClick` |
| `linkMain` | 브랜드 아이콘과 사이트 이름만 | `brandIcon`, `siteName`, `onClick` |
| `bookMark` | 게시글 제목, 본문, 닉네임, 통계, 오른쪽 북마크 | `showTag`, `tag`, `postTitle`, `body`, `commentCount`, `nickname`과 통계 props, `showBookmark`, `bookmarkActive`, `onBookmarkClick`, `onClick` |
| `communityTitle` | 커뮤니티 글 제목, 본문, 통계, 하단 구분선 | `showTag`, `tag`, `postTitle`, `body`, `commentCount`, `nickname`과 통계 props, `onClick` |
| `title` | 제목 한 줄과 통계. 커뮤니티 글 목록용 | `showTag`, `tag`, `postTitle`, `nickname`과 통계 props, `showTrailingDivider`, `onClick` |
| `image` | 왼쪽 썸네일, 제목, 통계 | `thumbnailUrl`, `postTitle`, `nickname`과 통계 props, `showTrailingDivider`, `onClick` |
| `comment` | 댓글. 아바타 크기 `md` | 아래 댓글 props |
| `commentxs` | 댓글. 아바타 크기 `xs`, 더 작은 글자 | 아래 댓글 props |
| `commentPlus` | 답글. 들여쓴 `reply-branch` 아이콘과 `@멘션` | 댓글 props와 `mentionName` |
| `commentPlusxs` | 작은 답글 | 댓글 props와 `mentionName` |
| `commentDeleted` | `삭제된 댓글입니다.` 한 줄 | 없음 |

통계 props는 `heartCount`, `viewCount`, `timeCount`이고 `title`과 `image`는 `chattingCount`도 읽습니다. 값은 문자열로 넘깁니다.

댓글 props는 `profileImage`, `nickname`, `isAuthor`, `timeCount`, `commentText`, `likeCount`, `isLiked`, `onLikeClick`, `onReplyClick`, `onProfileClick`, `onMenuClick`, `menuItems`, `menuOpen`, `onMenuOpenChange`, `menuDisplayMode`입니다.

## 예시

```jsx
const { UserItem, OutlinedButton } = window.GrimityDS;

function FollowList() {
  return (
    <div style={{ width: 360, display: "flex", flexDirection: "column", gap: "var(--spacing-16)" }}>
      <UserItem
        type="follow"
        profileImage="https://picsum.photos/id/64/200/200"
        nickname="그리미"
        followerCount="1.2k"
        followingCount="45"
      >
        <OutlinedButton size="small">팔로잉</OutlinedButton>
      </UserItem>
      <UserItem type="id" profileImage="https://picsum.photos/id/65/200/200" nickname="수채화" userId="watercolor" />
    </div>
  );
}
```

```jsx
const { UserItem } = window.GrimityDS;

function Comments() {
  return (
    <div style={{ width: 360, display: "flex", flexDirection: "column", gap: "var(--spacing-16)" }}>
      <UserItem
        type="comment"
        profileImage="https://picsum.photos/id/64/200/200"
        nickname="그리미"
        isAuthor
        timeCount="1시간 전"
        commentText="색감이 정말 좋아요."
        likeCount="3"
        isLiked
      />
      <UserItem
        type="commentPlus"
        profileImage="https://picsum.photos/id/65/200/200"
        nickname="수채화"
        mentionName="그리미"
        timeCount="방금"
        commentText="감사합니다."
        likeCount="0"
      />
      <UserItem type="commentDeleted" />
    </div>
  );
}
```

## 주의

- `bookMark` 타입은 기본으로 북마크 버튼을 그립니다. `showBookmark={false}`를 넘기면 숨깁니다.
- 댓글 계열은 `menuItems`를 넘기면 더보기 버튼에 메뉴가 붙고, 열림 여부는 `menuOpen`과 `onMenuOpenChange`로 제어합니다. 넘기지 않으면 `onMenuClick`만 호출됩니다.
- `radio` 타입은 `children`을 그리지 않습니다.
