const { cpSync, readdirSync } = require('node:fs');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

for (const directory of ['src', 'public']) {
  const root = path.join(__dirname, directory);
  for (const file of readdirSync(root, { recursive: true })) {
    if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'inherit' });
  }
}
cpSync(path.join(__dirname, 'public'), path.join(__dirname, 'dist'), { recursive: true });
console.log('Build thành công. Tài nguyên web được ghi vào dist/.');
