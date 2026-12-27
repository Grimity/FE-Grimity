import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

export const HOME = path.join(os.homedir(), ".cache/verify-grimity-web");
export const TOOLS_DIR = path.join(HOME, "tools");
export const CHECKOUT = fs.realpathSync(
  process.env.VERIFY_CHECKOUT ?? path.join(HERE, "../../../.."),
);

const checkoutKey = createHash("sha256").update(CHECKOUT).digest("hex").slice(0, 12);
export const RUN_DIR = path.join(HOME, "runs", checkoutKey);
const RUN_FILE = path.join(RUN_DIR, "run.json");

export const readRun = () =>
  fs.existsSync(RUN_FILE) ? JSON.parse(fs.readFileSync(RUN_FILE, "utf8")) : null;

const writeRun = (run, flag) => fs.writeFileSync(RUN_FILE, JSON.stringify(run, null, 2), { flag });

export const claimRun = (run) => {
  fs.mkdirSync(RUN_DIR, { recursive: true });
  try {
    writeRun(run, "wx");
    return true;
  } catch (error) {
    if (error.code === "EEXIST") return false;
    throw error;
  }
};

export const updateRun = (change) => writeRun({ ...readRun(), ...change }, "w");

export const git = (...args) =>
  execFileSync("git", ["-C", CHECKOUT, ...args], { encoding: "utf8" }).trim();

const output = (command, args) => {
  try {
    return execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch (error) {
    return error.stdout ?? "";
  }
};
const pidsFrom = (text) => text.split("\n").filter(Boolean).map(Number);

export const listenersOf = (port) =>
  pidsFrom(output("lsof", ["-nP", `-iTCP:${port}`, "-sTCP:LISTEN", "-t"]));

const groupOf = (pid) => Number(output("ps", ["-o", "pgid=", "-p", String(pid)]).trim());

export const startedAt = (pid) => output("ps", ["-o", "lstart=", "-p", String(pid)]).trim();

const directoriesOf = (pids) => {
  if (pids.length === 0) return [];
  const listing = output("lsof", ["-a", "-d", "cwd", "-p", pids.join(","), "-Fpn"]);
  return [...listing.matchAll(/^p(\d+)\n(?:f.*\n)?n(.*)$/gm)].map(([, pid, directory]) => ({
    pid: Number(pid),
    directory,
  }));
};

export const serversInCheckout = () =>
  directoriesOf(pidsFrom(output("lsof", ["-nP", "-iTCP", "-sTCP:LISTEN", "-t"])))
    .filter(({ directory }) => directory === CHECKOUT)
    .map(({ pid }) => pid);

const membersOf = (group) => pidsFrom(output("pgrep", ["-g", String(group)]));

export const isOurGroup = ({ group, startedAt: recorded }) => {
  const members = membersOf(group);
  if (members.length === 0) return false;
  if (members.includes(group)) return startedAt(group) === recorded;
  const directories = directoriesOf(members);
  return (
    directories.length === members.length &&
    directories.every(({ directory }) => directory === CHECKOUT)
  );
};

export const isServing = ({ port, group }) => {
  const listeners = listenersOf(port);
  return listeners.length > 0 && listeners.every((pid) => groupOf(pid) === group);
};

export const fetchState = async (apiUrl) => {
  const response = await fetch(`${apiUrl}/__verify/state`);
  return response.json();
};

export const isRunServing = async (run) =>
  run.processes?.length === 2 &&
  run.processes.every(isServing) &&
  (await fetchState(run.apiUrl).catch(() => ({}))).runId === run.runId;
