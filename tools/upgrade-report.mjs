import { readFileSync, writeFileSync } from 'node:fs';
const packageFile = (name) =>
  JSON.parse(readFileSync('node_modules/' + name + '/package.json', 'utf8'));
const core = packageFile('@angular/core');
const compiler = packageFile('@angular/compiler-cli');
const cli = packageFile('@angular/cli');
writeFileSync(
  'public/upgrade-report.json',
  JSON.stringify(
    {
      angular: core.version,
      cli: cli.version,
      typescript: packageFile('typescript').version,
      node: process.version,
      cliNodeRange: cli.engines.node,
      compilerTypeScriptRange: compiler.peerDependencies.typescript,
    },
    null,
    2,
  ),
);
