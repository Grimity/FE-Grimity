#!/usr/bin/env node
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { openBrowser } from "./browser.mjs";
import { FEED_IDS, POST_ID, USERS } from "./fixtures.mjs";
import { JOURNEYS } from "./journeys.mjs";
import {
  CHECKOUT,
  claimRun,
  fetchState,
  git,
  HOME,
  isOurGroup,
  isRunServing,
  isServing,
  listenersOf,
  readRun,
  RUN_DIR,
  serversInCheckout,
  startedAt,
  TOOLS_DIR,
  updateRun,
} from "./run-state.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PLAYWRIGHT_VERSION = "1.66.1";
const COOKIE_ALLOWED_PORTS = [3001, 3000];
const WARM_PATHS = [
  "/",
  "/write",
  "/following",
  "/login",
  `/feeds/${FEED_IDS.plain}`,
  `/feeds/${FEED_IDS.plain}/edit`,
  `/posts/${POST_ID}`,
  `/${USERS.author.url}`,
];
const READY_TIMEOUT_MS = 90_000;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const statusOf = async (url) => {
  try {
    return (await fetch(url, { redirect: "manual" })).status;
  } catch {
    return 0;
  }
};

const freePort = () =>
  new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });

const installTools = () => {
  const installed = path.join(TOOLS_DIR, "node_modules/playwright-core/package.json");
  if (
    fs.existsSync(installed) &&
    JSON.parse(fs.readFileSync(installed, "utf8")).version === PLAYWRIGHT_VERSION
  ) {
    return;
  }
  fs.mkdirSync(TOOLS_DIR, { recursive: true });
  fs.writeFileSync(path.join(TOOLS_DIR, "package.json"), '{"private":true}');
  const args = ["install", "--no-audit", "--no-fund", `playwright-core@${PLAYWRIGHT_VERSION}`];
  execFileSync("npm", args, { cwd: TOOLS_DIR, stdio: "inherit" });
};

const start = (name, port, command, args, env) => {
  const log = fs.openSync(path.join(RUN_DIR, `${name}.log`), "a");
  const child = spawn(command, args, {
    cwd: CHECKOUT,
    env: { ...process.env, ...env },
    detached: true,
    stdio: ["ignore", log, log],
  });
  child.on("error", () => {});
  if (child.pid === undefined) throw new Error(`${name} 프로세스를 띄우지 못했다: ${command}`);
  child.unref();
  const entry = { name, port, group: child.pid, startedAt: startedAt(child.pid) };
  updateRun({ processes: [...readRun().processes, entry] });
};

const waitFor = async (label, isReady) => {
  const deadline = Date.now() + READY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (await isReady()) return;
    await sleep(300);
  }
  throw new Error(`${label} 준비가 ${READY_TIMEOUT_MS / 1000}초 안에 끝나지 않았다.`);
};

const pickWebPort = () => {
  const [other] = serversInCheckout();
  if (other) {
    throw new Error(`이 폴더에서 다른 서버(pid ${other})가 돌고 있다. .next를 함께 쓸 수 없다.`);
  }
  const port = COOKIE_ALLOWED_PORTS.find((candidate) => listenersOf(candidate).length === 0);
  if (port) return port;
  throw new Error("3000번과 3001번이 모두 쓰이고 있다. 로그인 쿠키는 이 두 포트에서만 된다.");
};

const launch = async (run) => {
  const { runId, apiPort, webPort, apiUrl, webUrl } = run;
  start("api", apiPort, process.execPath, [path.join(HERE, "mock-api.mjs")], {
    VERIFY_API_PORT: String(apiPort),
    VERIFY_RUN_ID: runId,
  });
  start(
    "web",
    webPort,
    path.join(CHECKOUT, "node_modules/.bin/next"),
    ["dev", "-H", "localhost", "-p", String(webPort)],
    {
      NEXT_TELEMETRY_DISABLED: "1",
      NEXT_PUBLIC_BASE_URL: apiUrl,
      NEXT_PUBLIC_IMAGE_URL: apiUrl,
      NEXT_PUBLIC_SERVICE_URL: webUrl,
      NEXT_PUBLIC_GOOGLE_CLIENT_ID: "verify",
      NEXT_PUBLIC_KAKAO_APP_KEY: "verify",
      NEXT_PUBLIC_APPLE_CLIENT_ID: "verify",
      NEXT_PUBLIC_APPLE_REDIRECT_URI: webUrl,
      NEXT_PUBLIC_GA_TRACKING_ID: "",
      NEXT_PUBLIC_ADSENSE_CLIENT_ID: "",
      NEXT_PUBLIC_PORTONE_STORE_ID: "",
      NEXT_PUBLIC_PORTONE_CHANNEL_KEY: "",
    },
  );
  await waitFor("앱", () => {
    const stopped = readRun().processes.find((entry) => !isOurGroup(entry));
    if (stopped)
      throw new Error(`${stopped.name} 프로세스가 바로 끝났다. ${stopped.name}.log를 본다.`);
    return isRunServing(readRun());
  });
  await waitFor("홈", async () => (await statusOf(webUrl)) === 200);
  const statuses = await Promise.all(WARM_PATHS.map((pathname) => statusOf(webUrl + pathname)));
  if (statuses.some((status) => status !== 200)) {
    throw new Error(
      `열리지 않는 화면이 있다: ${WARM_PATHS.map((name, i) => `${name} ${statuses[i]}`)}`,
    );
  }
};

const up = async () => {
  if (!fs.existsSync(path.join(CHECKOUT, "node_modules"))) {
    fail("node_modules가 없다. 먼저 pnpm install --frozen-lockfile을 실행한다.");
  }
  const commit = git("rev-parse", "--short", "HEAD");
  const startedAtText = new Date().toISOString().replace(/\D/g, "");
  const runId = `${startedAtText}-${commit}`;
  const evidenceDir = path.join(HOME, "evidence", runId);
  if (!claimRun({ runId, commit, evidenceDir, processes: [] })) {
    fail("이미 실행 기록이 있다. doctor로 보고, 새로 띄우려면 down을 먼저 실행한다.");
  }
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
    process.once(signal, async () => {
      await down();
      process.exit(1);
    });
  }
  try {
    installTools();
    const webPort = pickWebPort();
    const apiPort = await freePort();
    fs.mkdirSync(path.dirname(evidenceDir), { recursive: true });
    fs.mkdirSync(evidenceDir);
    updateRun({
      webPort,
      apiPort,
      webUrl: `http://localhost:${webPort}`,
      apiUrl: `http://localhost:${apiPort}`,
      uncommittedFiles: git("status", "--porcelain").split("\n").filter(Boolean),
    });
    await launch(readRun());
  } catch (error) {
    await down();
    fail(`띄우지 못해 정리했다. ${error.message}`);
  }
  const { webUrl, apiUrl, uncommittedFiles } = readRun();
  console.log(`준비됨: ${webUrl} (모의 API ${apiUrl})`);
  console.log(`커밋: ${commit}, 커밋하지 않은 파일 ${uncommittedFiles.length}개`);
  console.log(`증거: ${evidenceDir}`);
};

const inspect = async () => {
  const run = readRun();
  if (!run) return [["실행 기록이 있다", false, "up을 먼저 실행한다"]];
  const owned = run.processes.map((entry) => [
    `${entry.name} 포트가 이번 실행의 것이다`,
    isServing(entry) && isOurGroup(entry),
    entry.port,
  ]);
  const isOwned = owned.length === 2 && owned.every(([, isOk]) => isOk);
  if (!isOwned || !(await isRunServing(run))) {
    return [...owned, ["모의 API가 이번 실행으로 답한다", false, "down 뒤에 다시 띄운다"]];
  }
  const metaCount = async () =>
    (await fetchState(run.apiUrl)).requests.filter(({ path: url }) => url.includes("/meta")).length;
  const head = git("rev-parse", "--short", "HEAD");
  const before = await metaCount();
  const detail = await statusOf(`${run.webUrl}/feeds/${FEED_IDS.plain}`);
  const after = await metaCount();
  return [
    ...owned,
    ["모의 API가 이번 실행으로 답한다", true, run.runId],
    ["띄운 뒤 커밋이 바뀌지 않았다", head === run.commit, `${run.commit} → ${head}`],
    ["그림 상세가 열린다", detail === 200, detail],
    ["웹이 모의 API를 부른다", after > before, `meta 요청 ${before} → ${after}`],
  ];
};

const doctor = async () => {
  const results = await inspect();
  for (const [label, isOk, detail] of results) {
    console.log(`${isOk ? "정상" : "이상"} | ${label} | ${detail}`);
  }
  if (results.some(([, isOk]) => !isOk)) process.exit(1);
};

const driveFeature = async (feature, isMobile, only) => {
  const tools = await openBrowser({ name: feature, isMobile });
  for (const [id, journey] of Object.entries(JOURNEYS[feature])) {
    if (only && only !== id) continue;
    console.log(`\n[${feature}/${id}] ${isMobile ? "모바일" : "PC"}`);
    try {
      await journey(tools);
    } catch (error) {
      tools.check(`${id}을 끝까지 진행한다`, false, error.message.split("\n")[0]);
      await tools.shot(`${id}-failed`);
    }
  }
  const { pageErrors, blockedHosts } = tools;
  tools.check("페이지 오류가 없다", pageErrors.length === 0, pageErrors.join(" / "));
  const grimityHosts = [...blockedHosts].filter((host) => host.endsWith("grimity.com"));
  tools.check("그리미티 서버를 부르지 않는다", grimityHosts.length === 0, grimityHosts.join(" "));
  await tools.close();
  const passed = tools.checks.filter(({ isOk }) => isOk).length;
  console.log(`\n${feature}: ${passed}/${tools.checks.length} 통과, 증거 ${tools.evidenceDir}`);
  return passed === tools.checks.length;
};

const drive = async ([target, ...options]) => {
  const isMobile = options.includes("--mobile");
  const onlyIndex = options.indexOf("--only");
  const only = onlyIndex < 0 ? null : (options[onlyIndex + 1] ?? "");
  const known = Object.keys(JOURNEYS);
  const features = target === "all" ? known : [target];
  if (!features.every((feature) => known.includes(feature))) {
    fail(`기능 이름은 all, ${known.join(", ")} 가운데 하나다.`);
  }
  if (only !== null && (target === "all" || !Object.hasOwn(JOURNEYS[target], only))) {
    const names = features.flatMap((feature) => Object.keys(JOURNEYS[feature]));
    fail(`--only에는 기능 하나와 그 기능의 여정 이름을 쓴다: ${names.join(", ")}`);
  }
  const results = [];
  for (const feature of features) results.push(await driveFeature(feature, isMobile, only));
  if (results.includes(false)) process.exit(1);
};

const stop = async (entry) => {
  if (!isOurGroup(entry)) return true;
  process.kill(-entry.group, "SIGTERM");
  for (let attempt = 0; attempt < 30 && isOurGroup(entry); attempt += 1) await sleep(200);
  if (isOurGroup(entry)) process.kill(-entry.group, "SIGKILL");
  for (let attempt = 0; attempt < 10 && isOurGroup(entry); attempt += 1) await sleep(200);
  return !isOurGroup(entry);
};

const down = async () => {
  const run = readRun();
  if (!run) return console.log("정리할 실행이 없다.");
  const stopped = await Promise.all(run.processes.map(stop));
  if (stopped.includes(false)) fail("끄지 못한 프로세스가 있어 실행 기록을 남겨 둔다.");
  fs.mkdirSync(run.evidenceDir, { recursive: true });
  for (const { name } of run.processes) {
    fs.copyFileSync(path.join(RUN_DIR, `${name}.log`), path.join(run.evidenceDir, `${name}.log`));
  }
  fs.rmSync(RUN_DIR, { recursive: true, force: true });
  return console.log(`정리했다. 증거는 남아 있다: ${run.evidenceDir}`);
};

const [command, ...args] = process.argv.slice(2);
const commands = { up, doctor, down, drive: () => drive(args) };
if (!commands[command])
  fail("사용법: verify.mjs up | doctor | drive <기능|all> [--mobile] [--only <id>] | down");
await commands[command]();
