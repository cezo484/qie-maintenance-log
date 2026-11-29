import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const requiredFiles = [
  "contracts/MaintenanceLog.sol",
  "test/MaintenanceLog.t.sol",
  "web/index.html",
  "web/app.js",
  "web/config.js",
  "web/styles.css",
  "README.md",
  "docs/deployment.md",
  "docs/demo-video-script.md",
  "docs/team-presentation.md"
];

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    throw new Error(`Missing ${file}`);
  }
}

function selector(signature) {
  return createHash("keccak-256").update(signature).digest("hex").slice(0, 8);
}

const expected = {
  "entryCount()": "0cbb0f83",
  "getEntry(uint256)": "bae78d7b",
  "hashNote(string)": "eae947f1",
  "addEntry(string,string)": "5ce308a7"
};

for (const [signature, value] of Object.entries(expected)) {
  const actual = selector(signature);
  if (actual !== value) {
    throw new Error(`${signature} selector mismatch: ${actual} !== ${value}`);
  }
}

const app = readFileSync(join(root, "web/app.js"), "utf8");
if (!app.includes("0x0cbb0f83") || !app.includes("0xbae78d7b")) {
  throw new Error("Frontend selectors are not wired");
}

const contract = readFileSync(join(root, "contracts/MaintenanceLog.sol"), "utf8");
for (const needle of ["function addEntry", "function entryCount", "function getEntry", "event EntryAdded"]) {
  if (!contract.includes(needle)) {
    throw new Error(`Contract missing ${needle}`);
  }
}

console.log("QIE Maintenance Log local checks passed");
console.log(`Files checked: ${requiredFiles.length}`);
console.log("Selectors verified: entryCount, getEntry, hashNote, addEntry");
