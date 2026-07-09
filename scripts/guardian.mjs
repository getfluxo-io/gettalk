#!/usr/bin/env node

import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const failures = [];

function fail(message) {
  failures.push(message);
}

function read(path) {
  return readFileSync(path, "utf8");
}

function requireFile(path) {
  if (!existsSync(path)) fail(`${path} is required`);
}

[
  ".github/CODEOWNERS",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ".github/workflows/guardian.yml",
  "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md",
  "GOVERNANCE.md",
  "LICENSE",
  "PHILOSOPHY.md",
  "README.md",
  "SECURITY.md",
  "SUPPORT.md",
  "docs/RFC_PROCESS.md",
  "docs/RFC_TEMPLATE.md",
  "docs/ADR_TEMPLATE.md",
].forEach(requireFile);

for (const [path, pattern] of [
  ["README.md", /mavulahq\/finance-platform/],
  ["README.md", /security@mavula\.io/],
  ["README.md", /legal@mavula\.io/],
  ["GOVERNANCE.md", /owner-led/],
  ["SECURITY.md", /security@mavula\.io/],
]) {
  if (!pattern.test(read(path))) fail(`${path} is missing ${pattern}`);
}

const tracked = spawnSync("git", ["ls-files"], { encoding: "utf8" });
if (tracked.status !== 0) fail("git ls-files failed");
for (const file of tracked.stdout.split("\n").filter(Boolean)) {
  if (/(^|\/)\.env($|\.(?!example$))/.test(file)) fail(`${file} must not be tracked`);
  if (file === "scripts/guardian.mjs") continue;
  if (/getfluxo-io|@getfluxo|mavula-io|packages\/fengine|packages\/fwk|packages\/fpay|packages\/finfra/.test(read(file))) {
    fail(`${file} contains legacy public identifiers`);
  }
}

if (failures.length > 0) {
  console.error("MAVULA governance guardian failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("MAVULA governance guardian passed.");
