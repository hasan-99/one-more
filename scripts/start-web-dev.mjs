import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const expoCli = resolve(projectRoot, 'node_modules', 'expo', 'bin', 'cli');
const expoArgs = process.argv.slice(2);
if (!expoArgs.includes('--port')) expoArgs.push('--port', '8091');

const child = spawn(process.execPath, [expoCli, 'start', '--web', ...expoArgs], {
  cwd: projectRoot,
  env: { ...process.env, NODE_ENV: 'development' },
  stdio: 'inherit',
});

child.on('error', (error) => {
  console.error('Failed to start the Expo web development server.', error);
  process.exitCode = 1;
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exitCode = code ?? 1;
});
