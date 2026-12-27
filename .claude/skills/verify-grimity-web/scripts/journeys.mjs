import { FEED_IDS, LINK_TEXT, POST_ID, USERS } from "./fixtures.mjs";

const UNKNOWN_FEED_ID = "f0000000-0000-4000-8000-00000000dead";
const detailPath = (id) => `/feeds/${id}`;
const button = (page, name) => page.getByRole("button", { name, exact: true });
const text = (page, value) => page.getByText(value, { exact: true });

const chooseFromMenu = async (page, trigger, item) => {
  await trigger.click();
  await text(page, item).last().click();
};
const moreButton = (page) => button(page, "더보기").filter({ visible: true }).first();
const heading = (page, title) => text(page, title).filter({ visible: true }).first();

const uploadedImage = async (page) => {
  const dataUrl = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 80;
    canvas.height = 100;
    canvas.getContext("2d").fillRect(0, 0, 80, 100);
    return canvas.toDataURL("image/png");
  });
  return {
    name: "verify.png",
    mimeType: "image/png",
    buffer: Buffer.from(dataUrl.split(",")[1], "base64"),
  };
};

const fillWriteForm = async (page, { title, content }) => {
  await page.locator("input[type=file]").setInputFiles(await uploadedImage(page));
  await page.getByPlaceholder("제목을 입력해주세요").fill(title);
  await page.getByPlaceholder("내용을 입력해주세요.").fill(content);
};

const waitForValue = async (input, value) => {
  await input.waitFor();
  await input
    .page()
    .waitForFunction(
      ([element, expected]) => element.value === expected,
      [await input.elementHandle(), value],
    );
};

const waitUntilEnabled = (page, label) =>
  page.waitForFunction(
    (name) =>
      [...document.querySelectorAll("button")].some(
        (element) => element.innerText.trim() === name && !element.disabled,
      ),
    label,
  );

const feedDetail = {
  "open-direct": async ({ page, state, open, check, shot }) => {
    await state({ reset: true, user: "viewer" });
    await open(detailPath(FEED_IDS.plain));
    await heading(page, "검증용 기본 그림").waitFor();
    await shot("open-direct");
    check("제목이 보인다", await heading(page, "검증용 기본 그림").isVisible());
    check("설명이 보인다", await heading(page, "기본 설명입니다").isVisible());
    check("작가 이름이 보인다", await heading(page, USERS.author.name).isVisible());
  },
  "open-from-home": async ({ page, state, open, check, shot }) => {
    await state({ reset: true, user: "viewer" });
    await open("/");
    await page
      .locator(`a[href="${detailPath(FEED_IDS.plain)}"]`)
      .first()
      .click();
    await page.waitForURL(`**${detailPath(FEED_IDS.plain)}`);
    await heading(page, "검증용 기본 그림").waitFor();
    await shot("open-from-home");
    check("홈의 카드에서 상세로 간다", await heading(page, "기본 설명입니다").isVisible());
  },
  "description-links": async ({ page, state, open, check, shot }) => {
    await state({ reset: true, user: "viewer" });
    await open(detailPath(FEED_IDS.links));
    const links = page.locator('a[href*="example.com"]');
    await links.first().waitFor();
    await shot("description-links");
    const hrefs = await links.evaluateAll((items) => items.map((item) => item.href));
    check(
      "주소 두 개가 링크가 된다",
      hrefs.join() === "https://example.com/process,https://www.example.com/shop",
      hrefs.join(" "),
    );
  },
  like: async ({ page, state, open, requests, check, shot }) => {
    await state({ reset: true, user: "viewer" });
    await open(detailPath(FEED_IDS.plain));
    await heading(page, "검증용 기본 그림").waitFor();
    await page.locator('[class*="actionStat"] button').first().click();
    await page.waitForTimeout(500);
    await shot("like");
    const { feeds } = await state();
    const { likedBy } = feeds.find(({ id }) => id === FEED_IDS.plain);
    check("좋아요 요청이 한 번 나간다", (await requests("PUT", /\/like$/)).length === 1);
    check("모의 서버에 좋아요가 남는다", likedBy.length === 1, `${likedBy.length}개`);
  },
  missing: async ({ page, open, check, shot }) => {
    await open(detailPath(UNKNOWN_FEED_ID));
    await page.waitForURL((url) => url.pathname === "/");
    await shot("missing");
    check("없는 그림은 홈으로 간다", new URL(page.url()).pathname === "/");
  },
};

const feedWriteEdit = {
  write: async ({ page, state, open, requests, check, shot }) => {
    await state({ reset: true, user: "author" });
    await open("/write");
    const submit = button(page, "업로드").last();
    await submit.waitFor();
    check("비어 있으면 업로드가 막힌다", await submit.isDisabled());
    await fillWriteForm(page, { title: "검증으로 올린 그림", content: "검증으로 쓴 내용" });
    await waitUntilEnabled(page, "업로드");
    await shot("write-filled");
    await submit.click();
    await page.waitForURL(/\/feeds\/c0000000-/);
    await heading(page, "검증으로 올린 그림").waitFor();
    await shot("write-saved");
    const [created] = await requests("POST", /^\/feeds$/);
    check(
      "제목과 내용이 서버로 간다",
      created?.body.title === "검증으로 올린 그림" &&
        created.body.content.includes("검증으로 쓴 내용"),
    );
    const { uploads, feeds } = await state();
    const [card] = created?.body.cards ?? [];
    const uploaded = uploads.find(({ name }) => name === card);
    check("올린 이미지가 저장소에 있다", uploaded?.size > 0, `${card} ${uploaded?.size}바이트`);
    await open(detailPath(feeds[0].id));
    await heading(page, "검증으로 올린 그림").waitFor();
    check("주소로 다시 열어도 상세가 나온다", page.url().endsWith(detailPath(feeds[0].id)));
    await open("/");
    const homeCard = page.locator(`a[href="${detailPath(feeds[0].id)}"]`);
    await homeCard.first().waitFor();
    await shot("write-home");
    check("홈 목록에도 나온다", (await homeCard.count()) > 0);
  },
  edit: async ({ page, state, open, requests, check, shot }) => {
    await state({ reset: true, user: "author" });
    await open(detailPath(FEED_IDS.plain));
    await heading(page, "검증용 기본 그림").waitFor();
    await chooseFromMenu(page, moreButton(page), "수정하기");
    await page.waitForURL("**/edit");
    const title = page.getByPlaceholder("제목을 입력해주세요");
    await waitForValue(title, "검증용 기본 그림");
    check("기존 제목이 채워진다", true);
    await title.fill("검증으로 고친 그림");
    await shot("edit-filled");
    await button(page, "수정").last().click();
    await page.waitForURL(`**${detailPath(FEED_IDS.plain)}`);
    await heading(page, "검증으로 고친 그림").waitFor();
    await shot("edit-saved");
    check("고친 제목이 상세에 보인다", await heading(page, "검증으로 고친 그림").isVisible());
    const [updated] = await requests("PUT", /^\/feeds\/[0-9a-f-]+$/);
    check("바꾸지 않은 내용은 그대로 간다", updated?.body.content.includes("기본 설명입니다"));
    await open(detailPath(FEED_IDS.plain));
    await heading(page, "검증으로 고친 그림").waitFor();
    check("새로 열어도 고친 제목이다", await heading(page, "검증으로 고친 그림").isVisible());
  },
  "save-failure": async ({ page, state, open, check, shot }) => {
    await state({
      reset: true,
      user: "author",
      faults: [{ method: "PUT", path: "^/feeds/[0-9a-f-]+$", status: 500, times: 1 }],
    });
    await open(`${detailPath(FEED_IDS.plain)}/edit`);
    const title = page.getByPlaceholder("제목을 입력해주세요");
    await waitForValue(title, "검증용 기본 그림");
    await title.fill("저장에 실패한 제목");
    await button(page, "수정").last().click();
    await page.getByText("수정 중 오류가 발생했습니다").first().waitFor();
    await shot("save-failure");
    check("실패해도 쓴 내용이 남는다", (await title.inputValue()) === "저장에 실패한 제목");
    await button(page, "수정").last().click();
    await page.waitForURL(`**${detailPath(FEED_IDS.plain)}`);
    await heading(page, "저장에 실패한 제목").waitFor();
    check("다시 누르면 저장된다", await heading(page, "저장에 실패한 제목").isVisible());
  },
};

const following = {
  list: async ({ page, state, open, requests, check, shot }) => {
    await state({ reset: true, user: "viewer" });
    await open("/following");
    await page.getByRole("heading", { name: "검증용 기본 그림" }).waitFor();
    await shot("list");
    const titles = await page.getByRole("heading", { level: 2 }).allInnerTexts();
    check(
      "팔로우한 작가의 그림만 최신순으로 나온다",
      titles.slice(0, 3).join() === "검증용 기본 그림,검증용 링크 그림,검증용 여러 장 그림" &&
        !titles.includes("검증용 관람객 그림"),
      titles.join(", "),
    );
    check("팔로잉 목록을 요청한다", (await requests("GET", /^\/feeds\/following/)).length > 0);
    const links = page.locator('article a[href*="example.com"]');
    check("설명의 주소가 링크가 된다", (await links.count()) === 2, LINK_TEXT);
  },
  "load-more": async ({ page, state, open, requests, check, shot }) => {
    await state({ reset: true, user: "viewer" });
    await open("/following");
    await page.getByRole("heading", { name: "검증용 여러 장 그림" }).scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 4000);
    const older = page.getByRole("heading", { name: "검증용 오래된 그림" });
    await older.waitFor();
    await older.scrollIntoViewIfNeeded();
    await shot("load-more");
    check("내리면 다음 쪽이 이어진다", await older.isVisible());
    check("다음 쪽 요청이 나간다", (await requests("GET", /following.*cursor=3/)).length > 0);
  },
  empty: async ({ page, state, open, check, shot }) => {
    await state({ reset: true, user: "newcomer" });
    await open("/following");
    await text(page, "팔로우한 작가가 없어요").waitFor();
    await shot("empty");
    check("팔로우가 없으면 안내가 나온다", await text(page, "팔로우한 작가가 없어요").isVisible());
  },
  "logged-out": async ({ page, state, open, check, shot }) => {
    await state({ reset: true, user: null });
    await open("/following");
    await page.waitForURL(/\/login/);
    await shot("logged-out");
    check("로그인하지 않으면 로그인 화면으로 간다", page.url().includes("redirect=%2Ffollowing"));
  },
};

const shareEverywhere = async ({ page, check, shot, external, webUrl }, openShare, expected) => {
  await openShare();
  await shot("share-options");
  await text(page, "카카오톡으로 공유").click();
  await openShare();
  await text(page, "X로 공유").click();
  await openShare();
  await text(page, "링크 복사하기").click();
  await text(page, "링크를 복사했어요").first().waitFor();
  await shot("share-copied");
  const { kakao, opened } = await external();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  const url = webUrl + expected.path;
  check(
    "카카오톡에 제목, 이미지, 주소가 간다",
    kakao[0]?.description === expected.title &&
      kakao[0].imageUrl.includes(expected.image) &&
      kakao[0].link.webUrl === url,
    JSON.stringify(kakao[0]),
  );
  const tweet = new URL(opened[0] ?? "about:blank");
  check(
    "X에 주소가 간다",
    tweet.origin + tweet.pathname === "https://twitter.com/intent/tweet" &&
      tweet.searchParams.get("url") === url,
    tweet.href,
  );
  check("주소가 복사된다", copied === url, copied);
};

const share = {
  "feed-header": async (tools) => {
    const { page, state, open } = tools;
    await state({ reset: true, user: "viewer" });
    await open(detailPath(FEED_IDS.plain));
    await heading(page, "검증용 기본 그림").waitFor();
    const openShare = async () => {
      await page.locator('[class*="headerActions"] > div').last().click();
      await text(page, "카카오톡으로 공유").waitFor();
    };
    await shareEverywhere(tools, openShare, {
      title: "검증용 기본 그림",
      image: `${FEED_IDS.plain}-1`,
      path: detailPath(FEED_IDS.plain),
    });
  },
  "feed-menu": async (tools) => {
    const { page, state, open } = tools;
    await state({ reset: true, user: "viewer" });
    await open(detailPath(FEED_IDS.plain));
    await heading(page, "검증용 기본 그림").waitFor();
    const menus = button(page, "더보기").filter({ visible: true });
    await shareEverywhere(tools, () => chooseFromMenu(page, menus.last(), "공유하기"), {
      title: "검증용 기본 그림",
      image: `${FEED_IDS.plain}-1`,
      path: detailPath(FEED_IDS.plain),
    });
  },
  profile: async (tools) => {
    const { page, state, open, shot } = tools;
    await state({ reset: true, user: "viewer" });
    await open(`/${USERS.author.url}`);
    await heading(page, USERS.author.name).waitFor();
    await shot("profile");
    await shareEverywhere(tools, () => chooseFromMenu(page, moreButton(page), "프로필 링크 공유"), {
      title: USERS.author.name,
      image: "thumbnail-default.png",
      path: `/${USERS.author.url}`,
    });
  },
  post: async (tools) => {
    const { page, state, open, shot } = tools;
    await state({ reset: true, user: "viewer" });
    await open(`/posts/${POST_ID}`);
    await heading(page, "검증용 게시글").waitFor();
    await shot("post");
    const menus = button(page, "더보기").filter({ visible: true });
    await shareEverywhere(tools, () => chooseFromMenu(page, menus.last(), "공유하기"), {
      title: "검증용 게시글",
      image: "thumbnail-default.png",
      path: `/posts/${POST_ID}`,
    });
  },
};

export const JOURNEYS = {
  "feed-detail": feedDetail,
  "feed-write-edit": feedWriteEdit,
  following,
  share,
};
