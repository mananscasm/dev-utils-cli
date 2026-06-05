#!/usr/bin/env node

import { existsSync, readdirSync } from "node:fs";

const required = ["README.md", "LICENSE", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", ".github/PULL_REQUEST_TEMPLATE.md"];
const missing = required.filter((path) => !existsSync(path));
const issueTemplates = existsSync(".github/ISSUE_TEMPLATE")
  ? readdirSync(".github/ISSUE_TEMPLATE").filter((file) => file.endsWith(".yml") || file.endsWith(".md"))
  : [];

console.log("Repository Health Report");
console.log("========================");
console.log(`Required files present: ${required.length - missing.length}/${required.length}`);
console.log(`Issue templates: ${issueTemplates.length}`);

if (missing.length) {
  console.log("\nMissing files:");
  for (const file of missing) console.log(`- ${file}`);
  process.exitCode = 1;
} else {
  console.log("\nLooks ready for contributors.");
}
