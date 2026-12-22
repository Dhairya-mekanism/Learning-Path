import path from 'node:path';
import {fileURLtoPath} from 'node:url';

const dirname = path.dirname(fileURLtoPath(import.meta.url))
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export default function greet(name) {
  return `Hello, ${name}! Running from: ${path.basename(dirname)}`;
}

