import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parse as parseToml } from "@iarna/toml";
import YAML from "yaml";

const rootDir = path.resolve(import.meta.dirname, "..");
const failures = [];

function assertJson(filePath) {
  JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function assertToml(filePath) {
  parseToml(fs.readFileSync(filePath, "utf8"));
}

function assertYaml(filePath) {
  YAML.parse(fs.readFileSync(filePath, "utf8"));
}

function assertSkill(skillDir) {
  const skillPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    failures.push(`missing SKILL.md in ${path.relative(rootDir, skillDir)}`);
    return;
  }

  const contents = fs.readFileSync(skillPath, "utf8");
  const match = contents.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    failures.push(
      `missing frontmatter in ${path.relative(rootDir, skillPath)}`,
    );
    return;
  }

  const frontmatter = YAML.parse(match[1]);
  if (!frontmatter?.name) {
    failures.push(
      `missing frontmatter.name in ${path.relative(rootDir, skillPath)}`,
    );
  }
  if (!frontmatter?.description) {
    failures.push(
      `missing frontmatter.description in ${path.relative(rootDir, skillPath)}`,
    );
  }
}

for (const relativePath of [
  "claude/settings.example.json",
  "codex/config.toml.example",
]) {
  const filePath = path.join(rootDir, relativePath);
  try {
    if (filePath.endsWith(".json")) {
      assertJson(filePath);
    } else if (filePath.endsWith(".toml")) {
      assertToml(filePath);
    } else if (filePath.endsWith(".yaml") || filePath.endsWith(".yml")) {
      assertYaml(filePath);
    }
  } catch (error) {
    failures.push(`invalid ${relativePath}: ${error.message}`);
  }
}

const skillsDir = path.join(rootDir, "skills");
for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
  if (entry.isDirectory()) {
    assertSkill(path.join(skillsDir, entry.name));
  }
}

if (failures.length > 0) {
  console.error("configuration validation failed");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("configuration validation passed");
