const fs = require('fs');
let lines = fs.readFileSync('src/App.jsx', 'utf8').split('\n');

const heroButton = `            <div className="mb-10">
              <a 
                href="/resume.pdf" 
                download
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest text-white bg-primary-blue shadow-3d hover:bg-blue-600 transition-all hover:-translate-y-1"
              >
                Download Resume
              </a>
            </div>`;

// Insert after line 561 (which is index 561)
lines.splice(562, 0, heroButton);

fs.writeFileSync('src/App.jsx', lines.join('\n'));
console.log('Hero button inserted.');
