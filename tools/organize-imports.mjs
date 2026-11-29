import ts from 'typescript';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
const names = [];
function walk(folder) {
  for (const name of readdirSync(folder)) {
    const path = resolve(folder, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (path.endsWith('.ts')) names.push(path);
  }
}
walk('src');
walk('projects');
const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
const options = ts.convertCompilerOptionsFromJson(
  config.config.compilerOptions,
  process.cwd(),
).options;
const host = {
  getScriptFileNames: () => names,
  getScriptVersion: () => '0',
  getScriptSnapshot: (file) =>
    existsSync(file) ? ts.ScriptSnapshot.fromString(readFileSync(file, 'utf8')) : undefined,
  getCurrentDirectory: () => process.cwd(),
  getCompilationSettings: () => options,
  getDefaultLibFileName: ts.getDefaultLibFilePath,
  fileExists: ts.sys.fileExists,
  readFile: ts.sys.readFile,
  readDirectory: ts.sys.readDirectory,
};
const service = ts.createLanguageService(host);
let count = 0;
for (const fileName of names) {
  const changes = service.organizeImports({ type: 'file', fileName }, {}, {});
  for (const change of changes) {
    let text = readFileSync(change.fileName, 'utf8');
    for (const edit of [...change.textChanges].sort((a, b) => b.span.start - a.span.start))
      text =
        text.slice(0, edit.span.start) +
        edit.newText +
        text.slice(edit.span.start + edit.span.length);
    writeFileSync(change.fileName, text);
    count++;
  }
}
service.dispose();
console.log('Organized imports in ' + count + ' source files.');
