import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
function run(args) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const npm = process.env.npm_execpath;
if (!npm) throw new Error('Run through npm run library:rehearsal');
run(['node_modules/@angular/cli/bin/ng.js', 'build', 'course-ui']);
mkdirSync('artifacts', { recursive: true });
run([npm, 'pack', './dist/course-ui', '--pack-destination', 'artifacts']);
const packageFile = JSON.parse(readFileSync('dist/course-ui/package.json', 'utf8'));
if (!packageFile.exports?.['.']) throw new Error('Missing supported entry point');
const bundle = readdirSync('dist/course-ui/fesm2022').find((name) => name.endsWith('.mjs'));
if (!readFileSync('dist/course-ui/fesm2022/' + bundle, 'utf8').includes('ngDeclareComponent'))
  throw new Error('Expected partial library compilation');
const archive = resolve('artifacts/course-ui-' + packageFile.version + '.tgz');
run([npm, 'install', '--no-save', '--package-lock=false', archive]);
run([
  'node_modules/@angular/cli/bin/ng.js',
  'build',
  'admin-consumer',
  '--configuration',
  'production,packed',
]);
console.log('Packed public API consumer build passed. Source path aliases were disabled.');
