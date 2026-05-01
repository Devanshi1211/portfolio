const fs = require('fs');
let c = fs.readFileSync('src/App.jsx', 'utf8');
c = c.replace(/import myPhoto from '\.\.\/my2\.png';\r?\n/g, '');
c = c.replace(/import collPhoto from '\.\.\/coll\.png';\r?\n/g, '');
c = c.replace(/import symbolLogo from '\.\.\/symbol\.png';\r?\n/g, '');
c = c.replace(/\{myPhoto\}/g, '"/images/my2.png"');
c = c.replace(/\{collPhoto\}/g, '"/images/coll.png"');
c = c.replace(/\{symbolLogo\}/g, '"/images/symbol.png"');
fs.writeFileSync('src/App.jsx', c);
