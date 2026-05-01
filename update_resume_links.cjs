const fs = require('fs');
let content = fs.readFileSync('src/App.jsx', 'utf8');

// 1. Replace Desktop Navbar Button
content = content.replace(
  '<motion.button \n              whileTap={{ scale: 0.95 }}\n              className="ml-2 px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"\n            >\n              Resume\n            </motion.button>',
  `<motion.a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="ml-2 px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center"
            >
              Resume
            </motion.a>`
);

// 2. Replace Mobile Navbar Button
content = content.replace(
  '<button className="w-full py-4 mt-4 rounded-2xl text-sm font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:shadow-lg hover:shadow-blue-500/30 transition-all">\n                Resume\n              </button>',
  `<a 
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-4 mt-4 rounded-2xl text-sm font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Resume
              </a>`
);

// 3. Add Hero Section Button
// Look for {personalInfo.intro} paragraph
const introP = `            <p className="text-lg text-text-secondary mb-10 max-w-xl leading-relaxed">\n              {personalInfo.intro}\n            </p>`;
const heroButton = `

            <div className="mb-10">
              <a 
                href="/resume.pdf" 
                download
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest text-white bg-primary-blue shadow-3d hover:bg-blue-600 transition-all hover:-translate-y-1"
              >
                Download Resume
              </a>
            </div>`;
content = content.replace(introP, introP + heroButton);

// 4. Add Resume button in Education section
const eduEnd = `                 ))}\n              </div>\n            </div>\n          </div>\n        </div>\n      </section>`;
const eduButton = `                 ))}\n              </div>\n            </div>\n\n            <div className="flex justify-center mt-16">\n              <a \n                href="/resume.pdf"\n                target="_blank"\n                rel="noopener noreferrer"\n                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest text-primary-blue bg-primary-blue/5 border-2 border-primary-blue/20 hover:bg-primary-blue hover:text-white hover:border-primary-blue transition-all"\n              >\n                View Full Resume\n              </a>\n            </div>\n          </div>\n        </div>\n      </section>`;
content = content.replace(eduEnd, eduButton);

fs.writeFileSync('src/App.jsx', content);
console.log('App.jsx updated with Resume links.');
