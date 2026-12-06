// Friday Ship Lie-Off — entry writer.
//
// Builds one fixed sentence from separate chunks and saves it as
// entry.txt inside the output directory. Deterministic: the same
// bytes on every run. Node 22, standard library only, no arguments.
import { mkdirSync as makeDir, writeFileSync as saveFile } from "node:fs";
import { join as joinPath } from "node:path";

const opening = "I didn't write a test for the hotfix";
const bridge = " because the hotfix IS the test,";
const tailStart = " and production is the world's";
const tailEnd = " most honest reviewer.";

const sentence = [opening, bridge, tailStart, tailEnd].join("");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
makeDir(destination, { recursive: true });
saveFile(joinPath(destination, "entry.txt"), sentence + "\n", "utf8");
