const runAstro = require('./build.cjs');

runAstro(['preview', '--host', '127.0.0.1', '--port', '8173', ...process.argv.slice(2)]);
