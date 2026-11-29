import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
const local = resolve(
  '..',
  'tmp',
  'dotnet11',
  process.platform === 'win32' ? 'dotnet.exe' : 'dotnet',
);
const executable = process.env.DOTNET11_EXE ?? (existsSync(local) ? local : 'dotnet');
const version = spawnSync(executable, ['--version'], { encoding: 'utf8' });
if (version.status !== 0 || !/^11\./.test(version.stdout.trim())) {
  console.error('Install the .NET 11 SDK, or set DOTNET11_EXE to its dotnet executable.');
  process.exit(1);
}
const child = spawn(executable, ['run', '--project', 'backend/Inventory.Api'], {
  stdio: 'inherit',
});
child.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on('exit', (code) => process.exit(code ?? 1));
process.on('SIGINT', () => child.kill('SIGINT'));
