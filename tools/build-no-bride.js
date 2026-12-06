// Builds the second version of the invitation (no bride name on the first page)
// into sites/hasanweddinginvitation/, which is deployed as its own Vercel project.
// Run from the project folder:  node tools/build-no-bride.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'sites', 'hasanweddinginvitation');
const DOMAIN = 'https://hasanweddinginvitation.vercel.app/';

fs.mkdirSync(out, { recursive: true });
for (const item of ['css', 'js', 'audio', 'og-invited.jpg', 'vercel.json']) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('Not found in index.html: ' + a); html = html.split(a).join(b); };
swap(
  '<h2 class="script name name-2"><span>Sheeba Tarique</span></h2>\n          <p class="son-line dau-line">D/O Tarique Ali Arain</p>',
  '<h2 class="script name name-2 name-2-alt"><span>Daughter of<br />Tarique Ali Arain</span></h2>'
);
swap('https://hassanweddinginvitation.vercel.app/', DOMAIN); // og:url and preview image
fs.writeFileSync(path.join(out, 'index.html'), html);

fs.appendFileSync(path.join(out, 'css', 'style.css'),
  '\n/* no-bride-name version */\n.name-2.name-2-alt { font-size: calc(var(--s) * 6.4); white-space: normal; }\n');

console.log('Built', out);
