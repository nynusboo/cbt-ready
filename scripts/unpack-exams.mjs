import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "exams");
const LOCAL_BUNDLE = path.join(ROOT, "exams-bundle.json.gz");
const REMOTE_BUNDLE_URL =
  "https://raw.githubusercontent.com/nynusboo/cbt-ready/main/exams-bundle.json.gz";
const EXPECTED_SHA256 =
  "0cf613b94677f21ab12e89b1183e122f8f14330677d52eb15cadafc726dcd719";

async function loadBundleBuffer() {
  if (fs.existsSync(LOCAL_BUNDLE)) {
    return fs.readFileSync(LOCAL_BUNDLE);
  }
  const response = await fetch(REMOTE_BUNDLE_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch exams bundle: HTTP ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  if (fs.existsSync(path.join(OUT_DIR, "index.json"))) {
    console.log("public/exams/index.json already present; skipping unpack.");
    return;
  }

  const gzBuf = await loadBundleBuffer();
  const digest = crypto.createHash("sha256").update(gzBuf).digest("hex");
  if (digest !== EXPECTED_SHA256) {
    throw new Error(`Bundle SHA-256 mismatch: expected ${EXPECTED_SHA256}, got ${digest}`);
  }

  const bundle = JSON.parse(zlib.gunzipSync(gzBuf).toString("utf8"));
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const entries = Object.entries(bundle);
  for (const [name, content] of entries) {
    fs.writeFileSync(path.join(OUT_DIR, name), String(content), "utf8");
  }
  console.log(`Unpacked ${entries.length} exam JSON files into public/exams/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
