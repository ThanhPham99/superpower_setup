#!/usr/bin/env node

import { parseArgs } from "node:util";
import { runInit } from "../src/index.js";
import { logInfo, logError, logWarning, LOG_COLORS } from "../src/utils.js";

const PACKAGE_VERSION = "1.1.0";

const HELP_TEXT = `
${LOG_COLORS.cyan}superpower_setup${LOG_COLORS.reset} - Install obra/superpowers into Google Antigravity projects

${LOG_COLORS.yellow}Usage:${LOG_COLORS.reset}
  npx superpower_setup init [options]    Download and install superpowers skills
  npx superpower_setup update [options]  Update superpowers to the latest version
  npx superpower_setup --help            Show help
  npx superpower_setup --version         Show version

${LOG_COLORS.yellow}Options:${LOG_COLORS.reset}
  --target <path>    Target directory (default: current directory)
  --branch <name>    Superpowers repo branch (default: main)
  --force            Overwrite existing files
  --global           Install to global directory (~/.gemini/antigravity/)
  --help, -h         Show help
  --version, -v      Show version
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
        global: { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
      },
      allowPositionals: true,
    });
    parsed_options = values;
  } catch (err) {
    logError(`Failed to parse arguments: ${err.message}`);
    process.exit(1);
  }

  if (parsed_options.help) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  // Warn if --global is used together with --target
  if (parsed_options.global && command_args.some((a) => a === "--target")) {
    logWarning("--target is ignored when using --global. Target will be ~/.gemini/antigravity/");
  }

  switch (command) {
    case "init":
      runInit({
        target_dir: parsed_options.target,
        branch: parsed_options.branch,
        is_force: parsed_options.force,
        is_update: false,
        is_global: parsed_options.global,
      });
      break;

    case "update":
      runInit({
        target_dir: parsed_options.target,
        branch: parsed_options.branch,
        is_force: true,
        is_update: true,
        is_global: parsed_options.global,
      });
      break;

    default:
      logError(`Invalid command: "${command}"`);
      logInfo('Run "npx superpower_setup --help" for usage instructions.');
      process.exit(1);
  }
}

main();
