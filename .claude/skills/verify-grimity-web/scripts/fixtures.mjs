export const USERS = {
  author: {
    id: "a0000000-0000-4000-8000-000000000001",
    url: "verify-author",
    name: "검증작가",
    isVerified: false,
    isAdult: false,
    follows: [],
  },
  viewer: {
    id: "a0000000-0000-4000-8000-000000000002",
    url: "verify-viewer",
    name: "검증관람객",
    isVerified: false,
    isAdult: false,
    follows: ["a0000000-0000-4000-8000-000000000001"],
  },
  newcomer: {
    id: "a0000000-0000-4000-8000-000000000003",
    url: "verify-newcomer",
    name: "검증신규",
    isVerified: false,
    isAdult: false,
    follows: [],
  },
};

export const FEED_IDS = {
  plain: "f0000000-0000-4000-8000-000000000001",
  links: "f0000000-0000-4000-8000-000000000002",
  multi: "f0000000-0000-4000-8000-000000000003",
  viewers: "f0000000-0000-4000-8000-000000000004",
  older: "f0000000-0000-4000-8000-000000000005",
};

export const POST_ID = "b0000000-0000-4000-8000-000000000001";

export const LINK_TEXT =
  "작업 과정은 https://example.com/process 와 www.example.com/shop 에 있어요";

const feed = (id, author, title, content, cardCount, minutesAgo) => ({
  id,
  author: USERS[author].id,
  title,
  content,
  tags: ["검증"],
  cards: Array.from(
    { length: cardCount },
    (_, index) => `v2/feed/${id}-${index + 1}_800x1000.webp`,
  ),
  minutesAgo,
  isPublic: true,
  isAdult: false,
  viewCount: 3,
  likedBy: [],
  savedBy: [],
  albumId: null,
});

export const createFeeds = () => [
  feed(FEED_IDS.viewers, "viewer", "검증용 관람객 그림", "관람객이 올린 그림입니다", 1, 5),
  feed(FEED_IDS.plain, "author", "검증용 기본 그림", "기본 설명입니다", 1, 10),
  feed(FEED_IDS.links, "author", "검증용 링크 그림", LINK_TEXT, 1, 20),
  feed(FEED_IDS.multi, "author", "검증용 여러 장 그림", "두 장짜리 그림입니다", 2, 30),
  feed(FEED_IDS.older, "author", "검증용 오래된 그림", "다음 쪽에서 나오는 그림입니다", 1, 50),
];

export const createPosts = () => [
  {
    id: POST_ID,
    author: USERS.author.id,
    title: "검증용 게시글",
    content: "<p>검증용 게시글 본문입니다</p>",
    type: "NORMAL",
    minutesAgo: 15,
  },
];
