const { spawnSync } = require('node:child_process');
const { join } = require('node:path');

function runAstro(args) {
  const cwd = join(__dirname, 'thecodymethod-main');
  const cli = join(cwd, 'node_modules', 'astro', 'bin', 'astro.mjs');
  const result = spawnSync(process.execPath, [cli, ...args], { cwd, stdio: 'inherit' });

  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}

if (require.main === module) runAstro(['build', ...process.argv.slice(2)]);

module.exports = runAstro;
