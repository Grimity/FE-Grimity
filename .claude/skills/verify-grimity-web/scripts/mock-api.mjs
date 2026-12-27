import http from "node:http";

import { createFeeds, createPosts, USERS } from "./fixtures.mjs";

const PORT = Number(process.env.VERIFY_API_PORT);
const RUN_ID = process.env.VERIFY_RUN_ID;
const ORIGIN = `http://localhost:${PORT}`;
const ADULT_ONLY_IMAGE = "v2/static/adult-only_1200x1200.png";
const PRIVATE_META_TITLE = "비공개 그림";
const SESSION_HEADER = "x-verify-session";
const SESSION_COOKIE = "verify_session";
const VERIFIED_AT = "2026-01-02T03:04:05.000Z";

const sessions = new Map();
const uploads = new Map();
const createdFeeds = new Map();
let lastNumber = 0;
const nextNumber = () => (lastNumber += 1);

const createSession = () => ({
  user: null,
  verification: "adult",
  users: structuredClone(USERS),
  feeds: createFeeds(),
  posts: createPosts(),
  faults: [],
  requests: [],
});

class BadRequest extends Error {}

const getSession = (request) => {
  const cookie = request.headers.cookie?.match(new RegExp(`${SESSION_COOKIE}=([\\w-]+)`))?.[1];
  const key = request.headers[SESSION_HEADER] ?? cookie ?? "default";
  if (!sessions.has(key)) sessions.set(key, createSession());
  return { key, session: sessions.get(key) };
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const imageUrl = (name) => `${ORIGIN}/${name}`;
const createdAt = (minutesAgo) => new Date(Date.now() - minutesAgo * 60_000).toISOString();

const readBody = async (request) => {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return Buffer.concat(chunks);
};

const placeholderImage = (name) => {
  const hue = [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 360;
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000">',
    `<rect width="800" height="1000" fill="hsl(${hue} 60% 70%)"/>`,
    `<text x="40" y="520" font-size="36">${name.split("/").pop()}</text>`,
    "</svg>",
  ].join("");
};

const createViews = (session) => {
  const me = session.user ? session.users[session.user] : null;
  const userOf = (id) => Object.values(session.users).find((user) => user.id === id);
  const isMine = (item) => me !== null && item.author === me.id;
  const canSee = (feed) => feed.isPublic || isMine(feed);
  const isRestricted = (feed) => feed.isAdult && !isMine(feed) && !me?.isAdult;
  const author = (id) => {
    const user = userOf(id);
    return { id: user.id, name: user.name, image: null, url: user.url, isBlocked: false };
  };
  const visible = (feed, restricted) => ({
    id: feed.id,
    title: feed.title,
    thumbnail: imageUrl(restricted ? ADULT_ONLY_IMAGE : (feed.thumbnail ?? feed.cards[0])),
    cards: restricted ? [imageUrl(ADULT_ONLY_IMAGE)] : feed.cards.map(imageUrl),
    content: restricted ? "" : feed.content,
    tags: restricted ? [] : feed.tags,
    likeCount: feed.likedBy.length,
    viewCount: feed.viewCount,
    commentCount: 0,
    createdAt: createdAt(feed.minutesAgo),
    isPublic: feed.isPublic,
    isAdult: feed.isAdult,
    isRestricted: restricted,
  });
  const feedView = (feed) => ({
    ...visible(feed, isRestricted(feed)),
    author: author(feed.author),
    album: null,
    comment: null,
    isLike: me !== null && feed.likedBy.includes(me.id),
    isSave: me !== null && feed.savedBy.includes(me.id),
  });
  const metaView = (feed) =>
    feed.isPublic
      ? visible(feed, feed.isAdult)
      : { ...visible(feed, true), title: PRIVATE_META_TITLE, isAdult: false, isRestricted: false };
  const profileView = (user) => ({
    id: user.id,
    name: user.name,
    image: null,
    url: user.url,
    isBlocked: false,
    isBlocking: false,
    description: "검증용 계정",
    backgroundImage: null,
    links: [],
    followerCount: Object.values(session.users).filter((other) => other.follows.includes(user.id))
      .length,
    followingCount: user.follows.length,
    feedCount: session.feeds.filter((feed) => feed.author === user.id && canSee(feed)).length,
    postCount: session.posts.filter((post) => post.author === user.id).length,
    isFollowing: me?.follows.includes(user.id) ?? false,
    albums: [],
  });
  const meView = () => ({
    ...profileView(me),
    provider: "GOOGLE",
    email: "verify@example.com",
    createdAt: VERIFIED_AT,
    hasNotification: false,
    hasUnreadChatMessage: false,
    isVerified: me.isVerified,
    isAdult: me.isAdult,
  });
  const postView = (post) => ({
    id: post.id,
    title: post.title,
    content: post.content,
    thumbnail: null,
    createdAt: createdAt(post.minutesAgo),
    type: post.type,
    viewCount: 1,
    commentCount: 0,
    likeCount: 0,
    isLike: false,
    isSave: false,
    author: author(post.author),
  });
  return { me, userOf, canSee, feedView, metaView, profileView, meView, postView };
};

const page = (items, query) => {
  const size = Number(query.get("size") ?? 20);
  const start = Number(query.get("cursor") ?? 0);
  const end = start + size;
  return {
    feeds: items.slice(start, end),
    nextCursor: end < items.length ? String(end) : null,
    totalCount: items.length,
  };
};

const USER_FEED_ORDERS = {
  latest: (a, b) => a.minutesAgo - b.minutesAgo,
  oldest: (a, b) => b.minutesAgo - a.minutesAgo,
  like: (a, b) => b.likedBy.length - a.likedBy.length,
};

const badRequest = { status: 400, body: { statusCode: 400 } };
const missing = { status: 404, body: { statusCode: 404, message: "NOT_FOUND" } };
const unauthorized = { status: 401, body: { statusCode: 401 } };
const adultRequired = {
  status: 403,
  body: { status: 403, errorCode: "ADULT_VERIFICATION_REQUIRED" },
};
const ok = (body) => ({ status: 200, body });
const done = { status: 204 };

const createUpload = (session) => {
  const name = `v2/feed/upload-${nextNumber()}_800x1000.webp`;
  uploads.set(name, { session, bytes: null });
  return { uploadUrl: imageUrl(name), imageUrl: imageUrl(name), imageName: name };
};

const FEED_ID = "([0-9a-f-]{36})";

const withFeed = (handler) => (context) => {
  const feed = context.session.feeds.find(({ id }) => id === context.params[0]);
  return feed && context.views.canSee(feed) ? handler({ ...context, feed }) : missing;
};
const withUser = (handler) => (context) => (context.views.me ? handler(context) : unauthorized);
const withOwnFeed = (handler) =>
  withUser(
    withFeed((context) =>
      context.feed.author === context.views.me.id ? handler(context) : missing,
    ),
  );
const toggle = (field, isOn) =>
  withUser(
    withFeed(({ feed, views }) => {
      feed[field] = feed[field].filter((id) => id !== views.me.id);
      if (isOn) feed[field].push(views.me.id);
      return done;
    }),
  );
const publicFeeds = ({ session, views, query }) =>
  ok(page(session.feeds.filter((feed) => feed.isPublic).map(views.feedView), query));
const searchFeeds = ({ session, views, query }) => {
  const keyword = query.get("keyword") ?? "";
  const matched = session.feeds.filter(
    (feed) => feed.isPublic && (feed.title.includes(keyword) || feed.tags.includes(keyword)),
  );
  if (query.get("sort") === "popular") matched.sort((a, b) => b.likedBy.length - a.likedBy.length);
  return ok(page(matched.map(views.feedView), query));
};
const listPosts = ({ session, views, query }) => {
  const type = query.get("type") ?? "ALL";
  const size = Number(query.get("size") ?? 10);
  const start = (Number(query.get("page") ?? 1) - 1) * size;
  const posts = session.posts.filter((post) => type === "ALL" || post.type === type);
  return ok({
    totalCount: posts.length,
    posts: posts.slice(start, start + size).map(views.postView),
  });
};

const routes = [
  ["GET", "/me", withUser(({ views }) => ok(views.meView()))],
  [
    "GET",
    "/me/identity-verification",
    withUser(({ views }) =>
      ok({
        isVerified: views.me.isVerified,
        isAdult: views.me.isAdult,
        verifiedAt: views.me.isVerified ? VERIFIED_AT : null,
        phoneNumber: views.me.isVerified ? "010-00**-00**" : null,
        name: views.me.isVerified ? "검*증" : null,
        birthDate: views.me.isVerified ? "2000-01-01" : null,
      }),
    ),
  ],
  [
    "POST",
    "/me/identity-verification",
    withUser(({ session, views, body }) => {
      if (typeof body.identityVerificationId !== "string") return badRequest;
      const status = { CI_TAKEN: 409, CI_MISMATCH: 409, CI_NOT_PROVIDED: 422, NOT_VERIFIED: 422 }[
        session.verification
      ];
      if (status) return { status, body: { status, errorCode: session.verification } };
      Object.assign(views.me, { isVerified: true, isAdult: session.verification === "adult" });
      return done;
    }),
  ],
  ["GET", "/me/albums", withUser(() => ok([]))],
  ["GET", "/feeds/latest", publicFeeds],
  ["GET", "/feeds/search", searchFeeds],
  ["GET", "/feeds/rankings", publicFeeds],
  [
    "GET",
    "/feeds/following",
    withUser(({ session, views, query }) =>
      ok(
        page(
          session.feeds
            .filter((feed) => feed.isPublic && views.me.follows.includes(feed.author))
            .map(views.feedView),
          query,
        ),
      ),
    ),
  ],
  [
    "POST",
    "/feeds",
    withUser(({ session, views, body }) => {
      if (body.isAdult && !views.me.isAdult) return adultRequired;
      const id = `c0000000-0000-4000-8000-${String(nextNumber()).padStart(12, "0")}`;
      const defaults = { isPublic: true, isAdult: false, viewCount: 0, likedBy: [], savedBy: [] };
      session.feeds.unshift({ ...defaults, ...body, id, author: views.me.id, minutesAgo: 0 });
      createdFeeds.set(id, session);
      return { status: 201, body: { id } };
    }),
  ],
  ["GET", `/feeds/${FEED_ID}`, withFeed(({ feed, views }) => ok(views.feedView(feed)))],
  [
    "GET",
    `/feeds/${FEED_ID}/meta`,
    ({ session, params }) => {
      const owner = createdFeeds.get(params[0]) ?? session;
      const feed = owner.feeds.find(({ id }) => id === params[0]);
      return feed ? ok(createViews(owner).metaView(feed)) : missing;
    },
  ],
  [
    "PUT",
    `/feeds/${FEED_ID}`,
    withOwnFeed(({ feed, views, body }) => {
      if (body.isAdult && !views.me.isAdult) return adultRequired;
      const toName = (value) => value.replace(`${ORIGIN}/`, "");
      Object.assign(feed, body, {
        cards: body.cards.map(toName),
        thumbnail: toName(body.thumbnail),
      });
      return done;
    }),
  ],
  [
    "DELETE",
    `/feeds/${FEED_ID}`,
    withOwnFeed(({ session, feed }) => {
      session.feeds = session.feeds.filter(({ id }) => id !== feed.id);
      return done;
    }),
  ],
  [
    "PUT",
    `/feeds/${FEED_ID}/view`,
    withFeed(({ feed }) => {
      feed.viewCount += 1;
      return done;
    }),
  ],
  ["PUT", `/feeds/${FEED_ID}/like`, toggle("likedBy", true)],
  ["DELETE", `/feeds/${FEED_ID}/like`, toggle("likedBy", false)],
  ["PUT", `/feeds/${FEED_ID}/save`, toggle("savedBy", true)],
  ["DELETE", `/feeds/${FEED_ID}/save`, toggle("savedBy", false)],
  ["GET", "/feed-comments", () => ok([])],
  [
    "GET",
    "/tags/popular",
    () => ok([{ tagName: "검증", thumbnail: imageUrl("v2/tag/verify.webp") }]),
  ],
  ["GET", "/posts/notices", () => ok([])],
  ["GET", "/posts", listPosts],
  [
    "GET",
    `/posts/${FEED_ID}(?:/meta)?`,
    ({ session, views, params }) => {
      const post = session.posts.find(({ id }) => id === params[0]);
      return post ? ok(views.postView(post)) : missing;
    },
  ],
  ["GET", "/post-comments", () => ok([])],
  ["GET", "/users/popular", () => ok([])],
  [
    "GET",
    "/users/profile/([\\w-]+)(?:/meta)?",
    ({ session, views, params }) => {
      const user = Object.values(session.users).find(({ url }) => url === params[0]);
      return user ? ok(views.profileView(user)) : missing;
    },
  ],
  [
    "GET",
    `/users/${FEED_ID}`,
    ({ views, params }) => {
      const user = views.userOf(params[0]);
      return user ? ok(views.profileView(user)) : missing;
    },
  ],
  [
    "GET",
    `/users/${FEED_ID}/feeds`,
    ({ session, views, params, query }) => {
      const compare = USER_FEED_ORDERS[query.get("sort") ?? "latest"];
      if (!compare) return badRequest;
      const feeds = query.has("albumId")
        ? []
        : session.feeds.filter((feed) => feed.author === params[0] && views.canSee(feed));
      return ok(page(feeds.toSorted(compare).map(views.feedView), query));
    },
  ],
  [
    "GET",
    `/users/${FEED_ID}/posts`,
    ({ session, views, params, query }) => {
      const size = Number(query.get("size") ?? 10);
      const start = (Number(query.get("page") ?? 1) - 1) * size;
      const posts = session.posts.filter((post) => post.author === params[0]);
      return ok(posts.slice(start, start + size).map(views.postView));
    },
  ],
  ["POST", "/images/get-upload-url", withUser(({ session }) => ok(createUpload(session)))],
  [
    "POST",
    "/images/get-upload-urls",
    withUser(({ session, body }) => ok(body.map(() => createUpload(session)))),
  ],
].map(([method, pattern, handle]) => ({ method, pattern: new RegExp(`^${pattern}$`), handle }));

const takeFault = (session, method, path) => {
  const index = session.faults.findIndex(
    (fault) => (fault.method ?? method) === method && new RegExp(fault.path).test(path),
  );
  if (index < 0) return null;
  const fault = session.faults[index];
  if (fault.times !== undefined) {
    fault.times -= 1;
    if (fault.times <= 0) session.faults.splice(index, 1);
  }
  return fault;
};

const patchAll = (items, patches = {}, matches) => {
  for (const [key, patch] of Object.entries(patches)) {
    const item = items.find((candidate) => matches(candidate, key));
    if (!item) throw new BadRequest(`없는 대상: ${key}`);
    Object.assign(item, patch);
  }
};

const readState = (session) => ({
  runId: RUN_ID,
  user: session.user,
  users: session.users,
  feeds: session.feeds,
  requests: session.requests,
  uploads: [...uploads]
    .filter(([, upload]) => upload.session === session && upload.bytes)
    .map(([name, upload]) => ({ name, size: upload.bytes.length })),
});

const updateState = (key, change) => {
  if (change.reset) {
    const previous = sessions.get(key);
    for (const [id, owner] of createdFeeds) if (owner === previous) createdFeeds.delete(id);
    for (const [name, { session }] of uploads) if (session === previous) uploads.delete(name);
    sessions.set(key, createSession());
  }
  const session = sessions.get(key);
  if (change.user && !session.users[change.user])
    throw new BadRequest(`없는 사용자: ${change.user}`);
  if ("user" in change) session.user = change.user;
  if (change.verification) session.verification = change.verification;
  if (change.faults) session.faults = change.faults;
  patchAll(
    Object.values(session.users),
    change.users,
    (user, key) => user.id === key || user === session.users[key],
  );
  patchAll(session.feeds, change.feeds, (feed, id) => feed.id === id);
  return readState(session);
};

const parseBody = (raw) => {
  if (raw.length === 0) return {};
  try {
    return JSON.parse(raw.toString()) ?? {};
  } catch {
    throw new BadRequest("JSON이 아니다.");
  }
};

const respond = async (request, send) => {
  const { pathname, searchParams } = new URL(request.url, ORIGIN);
  const { method } = request;
  if (method === "OPTIONS") return send(204);

  const raw = await readBody(request);
  if (pathname.startsWith("/v2/")) {
    const name = decodeURIComponent(pathname.slice(1));
    const upload = uploads.get(name);
    if (method === "PUT") {
      if (!upload) return send(403, "");
      upload.bytes = raw;
      const received = { method, path: pathname, body: { size: raw.length }, status: 200 };
      upload.session.requests.push(received);
      return send(200, "");
    }
    return upload?.bytes
      ? send(200, upload.bytes, "image/webp")
      : send(200, placeholderImage(name), "image/svg+xml");
  }

  const { key, session } = getSession(request);
  const body = parseBody(raw);
  if (pathname === "/__verify/state") {
    if (method === "GET") return send(200, JSON.stringify(readState(session)));
    return send(200, JSON.stringify(updateState(key, body)));
  }

  const fault = takeFault(session, method, pathname);
  const route = routes.find((item) => item.method === method && item.pattern.test(pathname));
  const run = () =>
    route
      ? route.handle({
          session,
          views: createViews(session),
          params: pathname.match(route.pattern).slice(1),
          query: searchParams,
          body,
        })
      : { status: 501, body: { statusCode: 501, message: "UNMOCKED" } };
  const skipsHandler = fault?.status !== undefined && !fault.applies;
  const handled = skipsHandler ? null : run();
  const result = fault?.status !== undefined ? { status: fault.status, body: {} } : handled;
  const path = searchParams.size > 0 ? `${pathname}?${searchParams}` : pathname;
  session.requests.push({ method, path, body, status: result.status });
  const payload = result.body === undefined ? undefined : JSON.stringify(result.body);
  if (fault?.delayMs) await sleep(fault.delayMs);
  return send(result.status, payload);
};

const server = http.createServer((request, response) => {
  const send = (status, body, type = "application/json") => {
    response.writeHead(status, {
      "access-control-allow-origin": request.headers.origin ?? ORIGIN,
      "access-control-allow-credentials": "true",
      "access-control-allow-methods": "GET,POST,PUT,PATCH,DELETE",
      "access-control-allow-headers":
        request.headers["access-control-request-headers"] ?? "content-type",
      "content-type": type,
    });
    response.end(body);
  };
  respond(request, send).catch((error) => {
    const statusCode = error instanceof BadRequest ? 400 : 500;
    if (statusCode === 500) console.error(error);
    send(statusCode, JSON.stringify({ statusCode, message: error.message }));
  });
});

server.listen(PORT, "127.0.0.1", () => console.log(`ready ${ORIGIN} run=${RUN_ID}`));
