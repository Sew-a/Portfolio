// Starts an npm script that serves the site, checks that the page and its JavaScript load,
// then stops the server. Used by CI for `npm run dev` and `npm run preview`.
//
//   node scripts/check-server.mjs <npm script> <base url> [extra module paths...]
//
// Write the paths without a leading slash: Git Bash on Windows rewrites "/src" to a disk path.
import { spawn, spawnSync } from "node:child_process";

const [script, base, ...extraPaths] = process.argv.slice(2);
if (!script || !base) {
  console.error("Usage: node scripts/check-server.mjs <npm script> <base url> [paths...]");
  process.exit(2);
}

const START_TIMEOUT_MS = 60_000;
const REQUEST_TIMEOUT_MS = 30_000;
const isWindows = process.platform === "win32";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const get = (path) =>
  fetch(new URL(path, base), { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

// Without this, a server that is already running would be checked instead of ours.
if (await get("/").then(() => true, () => false)) {
  console.error(`${base} is already in use. Stop that server and try again.`);
  process.exit(1);
}

let log = "";
const server = spawn(`npm run ${script}`, { shell: true, detached: !isWindows });
server.stdout.on("data", (chunk) => (log += chunk));
server.stderr.on("data", (chunk) => (log += chunk));

function stopServer() {
  if (server.exitCode !== null) return;
  // npm starts Vite as a child process, so stop the whole tree.
  if (isWindows) spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"]);
  else process.kill(-server.pid, "SIGTERM");
}

async function waitForPage() {
  const deadline = Date.now() + START_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`"npm run ${script}" exited early`);
    const response = await get("/").catch(() => null);
    if (response?.ok) return response.text();
    await sleep(500);
  }
  throw new Error(`${base} did not answer within ${START_TIMEOUT_MS / 1000}s`);
}

async function checkModule(path) {
  const response = await get(path);
  await response.text(); // Read it fully, so a response that breaks off counts as a failure.
  const type = response.headers.get("content-type") ?? "";
  // A missing file is answered with index.html and status 200, so check the type too.
  if (!response.ok || !type.includes("javascript")) {
    throw new Error(`${path} returned ${response.status} (${type || "no content type"})`);
  }
  console.log(`ok  ${path}`);
}

let failure = null;
try {
  const html = await waitForPage();
  if (!html.includes('id="root"')) throw new Error("The page has no #root element");
  console.log(`ok  ${base}`);

  const scripts = [...html.matchAll(/<script[^>]+src="(\/[^"]+)"/g)].map((match) => match[1].replaceAll("&amp;", "&"));
  if (scripts.length === 0) throw new Error("The page loads no JavaScript");
  for (const path of [...scripts, ...extraPaths]) await checkModule(path);
} catch (error) {
  failure = error;
} finally {
  stopServer();
}

if (failure) {
  console.error(`FAILED: ${failure.message} ${failure.cause ?? ""}\n\n--- npm run ${script} output ---\n${log}`);
  process.exit(1);
}
process.exit(0);
