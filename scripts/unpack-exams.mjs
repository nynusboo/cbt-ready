import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CHUNKS_DIR = join(ROOT, "exams-chunks");
const TARGET_DIR = join(ROOT, "public", "exams");

const chunkFiles = readdirSync(CHUNKS_DIR)
	.filter((name) => name.endsWith(".bin"))
	.sort();

if (chunkFiles.length === 0) {
	throw new Error(`No .bin chunks found in ${CHUNKS_DIR}`);
}

const gzBuffer = Buffer.concat(chunkFiles.map((name) => readFileSync(join(CHUNKS_DIR, name))));
const jsonText = gunzipSync(gzBuffer).toString("utf8");
const filesMap = JSON.parse(jsonText);

mkdirSync(TARGET_DIR, { recursive: true });

let count = 0;
for (const [filename, content] of Object.entries(filesMap)) {
	writeFileSync(join(TARGET_DIR, filename), JSON.stringify(content), "utf8");
	count++;
}

console.log(`Unpacked ${count} exam JSON files into ${TARGET_DIR}`);
