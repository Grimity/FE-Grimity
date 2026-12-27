import { randomUUID } from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { isRunServing, readRun, TOOLS_DIR } from "./run-state.mjs";

const SESSION_HEADER = "x-verify-session";
const SESSION_COOKIE = "verify_session";
const MOBILE_USER_AGENT =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36";
const VIEWPORTS = {
  pc: { viewport: { width: 1280, height: 900 } },
  mobile: {
    viewport: { width: 390, height: 844 },
    userAgent: MOBILE_USER_AGENT,
    hasTouch: true,
    isMobile: true,
  },
};

const hideDevOverlay = () => {
  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = "nextjs-portal { display: none !important; }";
    document.head.append(style);
  });
};

const recordExternalCalls = () => {
  window.__verify = { kakao: [], opened: [] };
  window.open = (url) => {
    window.__verify.opened.push(String(url));
    return null;
  };
  window.Kakao = {
    isInitialized: () => true,
    init: () => {},
    Share: { sendDefault: (message) => window.__verify.kakao.push(message.content) },
  };
};

const changeState = async (apiUrl, session, change) => {
  const response = await fetch(`${apiUrl}/__verify/state`, {
    method: "POST",
    headers: { [SESSION_HEADER]: session },
    body: JSON.stringify(change),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message);
  return result;
};

const assertServing = async (run) => {
  if (run && readRun()?.runId === run.runId && (await isRunServing(run))) return;
  throw new Error("이번 실행이 띄운 앱이 없다. verify.mjs doctor로 확인하고 다시 띄운다.");
};

const resolveOnly = (urls) => {
  const allowed = urls.map((url) => new URL(url).host).map((host) => `MAP ${host} ${host}`);
  return `--host-resolver-rules=${[...allowed, "MAP * ~NOTFOUND"].join(", ")}`;
};

const uniqueName = () =>
  `${new Date().toISOString().replace(/\D/g, "").slice(8, 17)}-${randomUUID().slice(0, 4)}`;

export const openBrowser = async ({ name, isMobile = false }) => {
  const run = readRun();
  await assertServing(run);
  const { chromium } = createRequire(path.join(TOOLS_DIR, "package.json"))("playwright-core");
  const viewport = isMobile ? "mobile" : "pc";
  const openedAs = uniqueName();
  const session = `${name}-${viewport}-${openedAs}`;
  const evidenceDir = path.join(run.evidenceDir, `${name}-${viewport}`, openedAs);
  fs.mkdirSync(path.dirname(evidenceDir), { recursive: true });
  fs.mkdirSync(evidenceDir);

  const allowedOrigins = [run.webUrl, run.apiUrl];
  const browser = await chromium.launch({
    channel: process.env.VERIFY_BROWSER_CHANNEL ?? "chrome",
    headless: true,
    args: [resolveOnly(allowedOrigins)],
  });
  const context = await browser.newContext({
    ...VIEWPORTS[viewport],
    serviceWorkers: "block",
    locale: "ko-KR",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  await context.addCookies([
    { name: SESSION_COOKIE, value: session, domain: "localhost", path: "/" },
  ]);
  await context.addInitScript(hideDevOverlay);
  await context.addInitScript(recordExternalCalls);

  const blockedHosts = new Set();
  const isOutside = ({ protocol, host }) =>
    /^(http|ws)/.test(protocol) &&
    !allowedOrigins.includes(`${protocol.replace("ws", "http")}//${host}`);
  await context.route(isOutside, (route) => {
    blockedHosts.add(new URL(route.request().url()).host);
    return route.abort();
  });
  await context.routeWebSocket(isOutside, (socket) => {
    blockedHosts.add(new URL(socket.url()).host);
    return socket.close();
  });

  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const checks = [];
  const apiRequests = [];
  let shotCount = 0;
  const check = (label, isOk, detail = "") => {
    checks.push({ label, isOk: Boolean(isOk), detail: String(detail) });
    console.log(`${isOk ? "통과" : "실패"} | ${label}${detail === "" ? "" : ` | ${detail}`}`);
  };
  const state = async (change = {}) => {
    await assertServing(run);
    if (change.reset) apiRequests.push(...(await changeState(run.apiUrl, session, {})).requests);
    return changeState(run.apiUrl, session, change);
  };
  const requests = async (method, pattern) =>
    (await state()).requests.filter(
      (request) => request.method === method && pattern.test(request.path),
    );

  return {
    page,
    context,
    evidenceDir,
    checks,
    pageErrors,
    blockedHosts,
    isMobile,
    state,
    requests,
    webUrl: run.webUrl,
    open: async (pathname) => {
      await assertServing(run);
      await page.goto(run.webUrl + pathname, { waitUntil: "load" });
      await page.waitForFunction(() => window.next?.router?.isReady);
    },
    external: () => page.evaluate(() => window.__verify),
    shot: async (label) => {
      shotCount += 1;
      const base = path.join(evidenceDir, `${String(shotCount).padStart(2, "0")}-${label}`);
      await page.screenshot({ path: `${base}.jpg`, type: "jpeg", quality: 80 });
      fs.writeFileSync(`${base}.aria.txt`, await page.locator("body").ariaSnapshot());
    },
    check,
    close: async () => {
      try {
        apiRequests.push(...(await state()).requests);
      } catch (error) {
        check("끝까지 모의 API가 답한다", false, error.message);
      }
      fs.writeFileSync(
        path.join(evidenceDir, "result.json"),
        JSON.stringify(
          {
            commit: run.commit,
            uncommittedFiles: run.uncommittedFiles,
            viewport,
            checks,
            pageErrors,
            blockedHosts: [...blockedHosts],
            apiRequests,
          },
          null,
          2,
        ),
      );
      await browser.close();
    },
  };
};
