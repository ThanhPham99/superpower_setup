import { existsSync, mkdirSync, readdirSync, statSync, copyFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";

// ─── Console colors ─────────────────────────────────────────────────
export const LOG_COLORS = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  dim: "\x1b[2m",
  bold: "\x1b[1m",
};

// ─── Logging helpers ────────────────────────────────────────────────
export function logInfo(message) {
  console.log(`${LOG_COLORS.blue}ℹ${LOG_COLORS.reset} ${message}`);
}

export function logSuccess(message) {
  console.log(`${LOG_COLORS.green}✔${LOG_COLORS.reset} ${message}`);
}

export function logWarning(message) {
  console.log(`${LOG_COLORS.yellow}⚠${LOG_COLORS.reset} ${message}`);
}

export function logError(message) {
  console.error(`${LOG_COLORS.red}✖${LOG_COLORS.reset} ${message}`);
}

export function logStep(step_number, total, message) {
  console.log(
    `\n${LOG_COLORS.cyan}[${step_number}/${total}]${LOG_COLORS.reset} ${LOG_COLORS.bold}${message}${LOG_COLORS.reset}`
  );
}

// ─── File system helpers ────────────────────────────────────────────
export function ensureDir(dir_path) {
  if (!existsSync(dir_path)) {
    mkdirSync(dir_path, { recursive: true });
  }
}

export function copyDirRecursive(source, destination) {
  ensureDir(destination);

  const entries = readdirSync(source);
  let copied_count = 0;

  for (const entry of entries) {
    const source_path = join(source, entry);
    const dest_path = join(destination, entry);
    const stat = statSync(source_path);

    if (stat.isDirectory()) {
      copied_count += copyDirRecursive(source_path, dest_path);
    } else {
      copyFileSync(source_path, dest_path);
      copied_count++;
    }
  }

  return copied_count;
}

export function cleanUp(temp_dir) {
  if (existsSync(temp_dir)) {
    rmSync(temp_dir, { recursive: true, force: true });
  }
}

// ─── Git helpers ────────────────────────────────────────────────────
export function checkGitInstalled() {
  try {
    execSync("git --version", { stdio: "pipe" });
    return true;
  } catch {
    return false;
  }
}

export function cloneRepo({ repo_url, target_dir, branch }) {
  execSync(
    `git clone --depth 1 --branch ${branch} --single-branch "${repo_url}" "${target_dir}"`,
    { stdio: "pipe" }
  );
}
