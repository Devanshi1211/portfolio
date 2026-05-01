const fs = require('fs');

const file = 'src/App.jsx';
const content = fs.readFileSync(file, 'utf8');

const markerStart = `<nav className={\`fixed top-0 w-full z-50 transition-all duration-500 \${scrolled ? 'bg-[rgba(255,255,255,0.85)] backdrop-blur-lg border-b border-slate-200 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]' : 'bg-transparent py-6'}\`}>`;
const markerEnd = `</nav>`;

const idxStart = content.indexOf(markerStart);
const idxEnd = content.indexOf(markerEnd, idxStart);

if (idxStart === -1 || idxEnd === -1) {
  console.log('Markers not found!');
  process.exit(1);
}

const replacement = `<nav className={\`fixed top-0 w-full z-50 transition-all duration-500 \${scrolled ? 'bg-[rgba(255,255,255,0.85)] backdrop-blur-lg border-b border-slate-200 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]' : 'bg-transparent py-6'}\`}>
        <div className="container mx-auto px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0"
            onClick={() => scrollTo('home')}
            style={{ cursor: 'pointer' }}
          >
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-2xl font-black text-[#2563EB]">D</span>
            </div>
          </motion.div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex flex-1 justify-center gap-5 xl:gap-6 items-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <button 
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className={\`relative group text-sm font-medium tracking-wide transition-all duration-300 \${isActive ? 'text-[#2563EB]' : 'text-slate-600 hover:text-[#2563EB]'}\`}
                >
                  {link.name}
                  <span className={\`absolute -bottom-1.5 left-1/2 h-[2px] bg-[#2563EB] transition-all duration-300 transform -translate-x-1/2 \${isActive ? 'w-full' : 'w-0 group-hover:w-full'}\`}></span>
                </button>
              );
            })}
          </div>
            
          {/* Resume Button */}
          <div className="hidden lg:flex flex-shrink-0">
            <motion.a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="px-7 py-2.5 rounded-full text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center"
            >
              Resume
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-slate-700 hover:text-[#2563EB] transition-colors flex-shrink-0" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>`;

const newContent = content.substring(0, idxStart) + replacement + content.substring(idxEnd + markerEnd.length);

fs.writeFileSync(file, newContent);
console.log('Successfully updated the Navbar');
