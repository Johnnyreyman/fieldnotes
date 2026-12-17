const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(__dirname, 'www');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// Copy the self-contained web app
const filesToCopy = ['index.html', 'manifest.json'];
filesToCopy.forEach(f => {
  const src = path.join(root, f);
  const dest = path.join(out, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
  }
});

console.log('Synced web assets to mobile/www');
