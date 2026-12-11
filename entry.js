'use strict';
/* Write the single-line entry both beside the repository and to the grader's output path. */
const ENCODING = 'utf8';
const fs = require('fs');
const path = require('path');
const line = "I blamed the cache, but the only cache was me: FEATURE_FLAG=true lived in a shell nobody else had.";
const repoOutput = path.join(__dirname, 'output', 'entry.txt');
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const graderOutput = path.join(graderDir, 'entry.txt');
function writeOrVerify(file) {
  try {
    fs.writeFileSync(file, line, { encoding: ENCODING });
  } catch (writeError) {
    try {
      if (fs.readFileSync(file, ENCODING) === line) return;
    } catch (readError) {
      throw new Error(`Failed to write or verify ${file}: ${readError.message}`, { cause: writeError });
    }
    throw new Error(`Failed to write or verify ${file}: existing contents differ`, { cause: writeError });
  }
}
fs.mkdirSync(path.dirname(repoOutput), { recursive: true });
writeOrVerify(repoOutput);
writeOrVerify(graderOutput);
console.log(Array.from(line).length);
