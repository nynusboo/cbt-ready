import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "exams");
const IMG_OUT_DIR = path.join(ROOT, "public", "exam-images");
const RAW_BASE = "https://raw.githubusercontent.com/nynusboo/cbt-ready/main";
const EXAMS_SHA256 =
  "bb0b8421edee992e5a37ec30812366b7bdf1a8eb39b53b2cb8e79c75aea5e592";
const IMAGES_SHA256 =
  "f798dade8955a9d84f47599b0815ba7a9e6a304de046990e52d43ff50a13d4b2";

async function loadVerifiedBuffer(filename, expectedSha256) {
  const localPath = path.join(ROOT, filename);
  let buf;
  if (fs.existsSync(localPath)) {
    buf = fs.readFileSync(localPath);
  } else {
    const response = await fetch(`${RAW_BASE}/${filename}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${filename}: HTTP ${response.status}`);
    }
    buf = Buffer.from(await response.arrayBuffer());
  }
  const digest = crypto.createHash("sha256").update(buf).digest("hex");
  if (digest !== expectedSha256) {
    throw new Error(`${filename} SHA-256 mismatch: expected ${expectedSha256}, got ${digest}`);
  }
  return buf;
}

async function unpackExams() {
  if (fs.existsSync(path.join(OUT_DIR, "index.json"))) {
    console.log("public/exams/index.json already present; skipping exams unpack.");
    return;
  }
  const gzBuf = await loadVerifiedBuffer("exams-bundle.json.gz", EXAMS_SHA256);
  const bundle = JSON.parse(zlib.gunzipSync(gzBuf).toString("utf8"));
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const entries = Object.entries(bundle);
  for (const [name, content] of entries) {
    fs.writeFileSync(path.join(OUT_DIR, name), String(content), "utf8");
  }
  console.log(`Unpacked ${entries.length} exam JSON files into public/exams/.`);
}

async function unpackImages() {
  const existing = fs.existsSync(IMG_OUT_DIR) ? fs.readdirSync(IMG_OUT_DIR) : [];
  if (existing.length >= 66) {
    console.log(`public/exam-images/ already has ${existing.length} files; skipping images unpack.`);
    return;
  }
  const tarBuf = await loadVerifiedBuffer("exams-images.tar.gz", IMAGES_SHA256);
  fs.mkdirSync(IMG_OUT_DIR, { recursive: true });
  const tmpTar = path.join(os.tmpdir(), `cbt-exam-images-${process.pid}.tar.gz`);
  fs.writeFileSync(tmpTar, tarBuf);
  try {
    execFileSync("tar", ["-xzf", tmpTar, "-C", IMG_OUT_DIR], { stdio: "inherit" });
  } finally {
    fs.rmSync(tmpTar, { force: true });
  }
  const count = fs.readdirSync(IMG_OUT_DIR).length;
  console.log(`Unpacked ${count} exam images into public/exam-images/.`);
}

async function main() {
  await unpackExams();
  await unpackImages();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});