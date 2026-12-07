const fs = require('fs');
const path = require('path');
const root = process.cwd();
const out = path.join(root, 'www');
const excluded = new Set(['.git','.github','node_modules','android','www','scripts','.vercel']);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
function copyDir(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (src === root && excluded.has(entry.name)) continue;
    if (entry.name.startsWith('.')) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) { fs.mkdirSync(to, { recursive: true }); copyDir(from, to); }
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}
copyDir(root, out);
if (!fs.existsSync(path.join(out, 'index.html'))) throw new Error('index.html was not copied into www');
console.log('Prepared PIXY web assets for Android');
