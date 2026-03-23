// Sets the correct working directory before starting Next.js dev server
const { spawn } = require('child_process');

const appDir = 'C:\\Users\\fegon\\Proyectos claude\\Intento 2\\fast-brand-creator\\apps\\web';
const nodeExe = 'C:\\Program Files\\nodejs\\node.exe';
const nextBin = 'C:\\Users\\fegon\\Proyectos claude\\Intento 2\\fast-brand-creator\\node_modules\\.pnpm\\next@14.2.35_@opentelemetry+api@1.9.0_react-dom@18.3.1_react@18.3.1__react@18.3.1\\node_modules\\next\\dist\\bin\\next';

// Use PORT env var if provided (by preview_start), fall back to 3000
const port = process.env.PORT || '3000';

const child = spawn(nodeExe, [nextBin, 'dev', '--port', port], {
  cwd: appDir,
  stdio: 'inherit',
  env: { ...process.env },
});

child.on('exit', (code) => process.exit(code ?? 0));
child.on('error', (err) => { console.error(err); process.exit(1); });
