import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = 'Spring-Jawed Stapler, c. 2003 CE, stamped steel and gray polymer; used to bind sacred memos until ritually jammed. Donated by Kevin from Legal, who never forgave Finance.';
const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 180 || /[\r\n\u2028\u2029]/.test(text)) {
  throw new Error('Placard does not meet the single-line length gate');
}

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const configuredDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputDir = isAbsolute(configuredDir) ? configuredDir : resolve(scriptDir, configuredDir);
const outputPath = resolve(outputDir, 'entry.txt');
const expected = Buffer.from(`${text}\n`, 'utf8');
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, expected);
if (!readFileSync(outputPath).equals(expected)) {
  throw new Error('Written entry does not match expected bytes');
}
