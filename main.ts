import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const file = path.split('in').join('out');
  const text = readFileSync(path, 'utf8').split('\n').slice(1).join('\n');
  writeFileSync(file, text.replace(/(.)\1*/g,$=>$.length+$[0]));
}