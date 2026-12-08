import fs from 'node:fs';
import path from 'node:path';

export function loadJsonData<T>(relativePath: string): T {
  const fullPath = path.resolve(__dirname, '..', relativePath);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T;
}
