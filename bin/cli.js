#!/usr/bin/env node

import { parseArgs } from "node:util";
import { runInit } from "../src/index.js";
import { logInfo, logError, LOG_COLORS } from "../src/utils.js";

const PACKAGE_VERSION = "1.0.0";

const HELP_TEXT = `
${LOG_COLORS.cyan}superpower_setup${LOG_COLORS.reset} - Cài đặt obra/superpowers vào Google Antigravity project

${LOG_COLORS.yellow}Usage:${LOG_COLORS.reset}
  npx superpower_setup init [options]    Tải và cài đặt superpowers skills
  npx superpower_setup update [options]  Cập nhật superpowers lên phiên bản mới nhất
  npx superpower_setup --help            Hiển thị help
  npx superpower_setup --version         Hiển thị version

${LOG_COLORS.yellow}Options:${LOG_COLORS.reset}
  --target <path>    Thư mục đích (mặc định: thư mục hiện tại)
  --branch <name>    Branch của repo superpowers (mặc định: main)
  --force            Ghi đè files đã tồn tại
  --help, -h         Hiển thị help
  --version, -v      Hiển thị version
`;

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "--help" || command === "-h") {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  if (command === "--version" || command === "-v") {
    console.log(`superpower_setup v${PACKAGE_VERSION}`);
    process.exit(0);
  }

  const command_args = args.slice(1);

  let parsed_options;
  try {
    const { values } = parseArgs({
      args: command_args,
      options: {
        target: { type: "string", default: process.cwd() },
        branch: { type: "string", default: "main" },
        force: { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
      },
      allowPositionals: true,
    });
    parsed_options = values;
  } catch (err) {
    logError(`Lỗi parse arguments: ${err.message}`);
    process.exit(1);
  }

  if (parsed_options.help) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  switch (command) {
    case "init":
      runInit({
        target_dir: parsed_options.target,
        branch: parsed_options.branch,
        is_force: parsed_options.force,
        is_update: false,
      });
      break;

    case "update":
      runInit({
        target_dir: parsed_options.target,
        branch: parsed_options.branch,
        is_force: true,
        is_update: true,
      });
      break;

    default:
      logError(`Lệnh không hợp lệ: "${command}"`);
      logInfo('Chạy "npx superpower_setup --help" để xem hướng dẫn.');
      process.exit(1);
  }
}

main();
