import { spawn } from "node:child_process";
import { watch } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import serve from "./serve.js";

const SCRIPT_FILE = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SCRIPT_FILE), "..");
const BUILD_FILE = path.join(ROOT, "scripts/build.js");
const PORT = Number(process.env.PORT ?? 4173);
const isMain = process.argv[1] && path.resolve(process.argv[1]) === SCRIPT_FILE;

function dev() {
  let buildProcess = null;
  let timer = null;

  const runBuild = () => {
    buildProcess?.kill();
    buildProcess = spawn(process.execPath, [BUILD_FILE], { stdio: "inherit" });
  };

  const onChange = () => {
    clearTimeout(timer);
    timer = setTimeout(runBuild, 100);
  };

  runBuild();
  serve(PORT);

  watch(path.join(ROOT, "content"), { recursive: true }, onChange);
  watch(path.join(ROOT, "src"), { recursive: true }, onChange);
}

if (isMain) dev();

export default dev;
