import ts from 'typescript';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const text = readFileSync('src/app/app.routes.ts', 'utf8'),
  source = ts.createSourceFile('app.routes.ts', text, ts.ScriptTarget.Latest, true);
const imports = source.statements
  .filter(ts.isImportDeclaration)
  .map((node) => node.getText(source))
  .join('\n');
const snippets = {};
function visit(node) {
  if (
    ts.isVariableDeclaration(node) &&
    node.name.getText(source) === 'routes' &&
    node.initializer &&
    ts.isArrayLiteralExpression(node.initializer)
  ) {
    for (const entry of node.initializer.elements) {
      if (!ts.isObjectLiteralExpression(entry)) continue;
      const path = entry.properties.find(
        (property) => ts.isPropertyAssignment(property) && property.name.getText(source) === 'path',
      );
      if (!path || !ts.isPropertyAssignment(path) || !ts.isStringLiteral(path.initializer))
        continue;
      const number = Number(path.initializer.text.match(/^prompt-(\d+)/)?.[1]);
      if (
        number &&
        entry.properties.some((property) => property.name?.getText(source) === 'loadComponent')
      )
        snippets[number] =
          imports + '\nconst lessonRoute: Routes[number] = ' + entry.getText(source) + ';';
    }
  }
  ts.forEachChild(node, visit);
}
visit(source);
mkdirSync('docs', { recursive: true });
writeFileSync('docs/route-snippets.json', JSON.stringify(snippets, null, 2));
