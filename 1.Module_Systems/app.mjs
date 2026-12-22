import {add,multiply} from './math.mjs'
import greet from './math.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url';

console.log(greet("Dhairya"));
console.log("2 + 3 =", add(2, 3));
console.log("4 * 5 =", multiply(4, 5));

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const infoFile = path.join(dirname, "cjs-test.txt");
fs.writeFileSync(infoFile, "Written from CommonJS!\n", "utf-8");
console.log("Saved file to:", infoFile);