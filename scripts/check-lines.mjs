import { globSync, readFileSync } from 'node:fs';

const limit = 400;
const files = globSync('**/*.{ts,html,scss,css,js,cjs,mjs,sql,md,json,yaml,yml}', {
  exclude: [
    '**/node_modules/**',
    'dist/**',
    'coverage/**',
    'out-tsc/**',
    'tmp/**',
    'private/**',
    'Figma-Design/**',
    'n8n/**/*.json',
    '**/package-lock.json',
  ],
});

/** Count blank lines and comments, excluding the empty segment after a final newline. */
function countLines(text) {
  const lines = text.split(/\r\n|[\r\n\u2028\u2029]/);
  return lines.at(-1) === '' ? lines.length - 1 : lines.length;
}

for (const file of files) {
  const count = countLines(readFileSync(file, 'utf8'));
  if (count > limit) {
    console.error(`${file} has ${count} lines. Maximum allowed is ${limit}.`);
    process.exitCode = 1;
  }
}
