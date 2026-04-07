const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const imagesDir = path.join(publicDir, 'images');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir);
}

const sourceDir = 'C:\\Users\\USER\\.gemini\\antigravity\\brain\\c5e9e796-de01-4d2a-bca6-39231860b1d8';

const files = fs.readdirSync(sourceDir);

const copyMap = [
  { prefix: 'hero_fruit_bowl', target: 'hero_fruit_bowl.png' },
  { prefix: 'orchard_regenerative', target: 'orchard.png' },
  { prefix: 'soil_roots', target: 'soil.png' },
  { prefix: 'artisan_journal', target: 'journal.png' }
];

files.forEach(file => {
  for (const map of copyMap) {
    if (file.startsWith(map.prefix) && file.endsWith('.png')) {
      fs.copyFileSync(path.join(sourceDir, file), path.join(imagesDir, map.target));
      console.log(`Copied ${file} to ${map.target}`);
    }
  }
});
console.log('Image setup complete.');
