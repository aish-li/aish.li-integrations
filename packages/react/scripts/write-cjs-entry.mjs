import { existsSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cjsDir = new URL("../dist/cjs/", import.meta.url);
const cjsPath = cjsDir.pathname;

if (!existsSync(cjsPath)) {
  throw new Error(`Expected CJS build directory to exist: ${cjsPath}`);
}

// Rename compiled .js files to .cjs and update relative require() specifiers so
// Node resolves CommonJS cleanly inside a "type": "module" package.
const files = readdirSync(cjsPath).filter((name) => name.endsWith(".js"));
for (const file of files) {
  const fullPath = join(cjsPath, file);
  let code = readFileSync(fullPath, "utf8");
  code = code.replace(/require\("(\.\/[^"]+?)(?:\.js)?"\)/g, 'require("$1.cjs")');
  const nextPath = join(cjsPath, file.replace(/\.js$/, ".cjs"));
  writeFileSync(fullPath, code, "utf8");
  renameSync(fullPath, nextPath);
}
