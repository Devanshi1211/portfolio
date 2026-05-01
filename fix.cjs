const fs = require('fs');

const file = 'src/App.jsx';
const content = fs.readFileSync(file, 'utf8');

const marker1 = 'return certificatesData.filter(cert => cert.cat === certTab);';
const marker2 = '<div className="text-xs font-black uppercase tracking-[0.3em] text-text-secondary mb-4">';

const idx1 = content.indexOf(marker1);
const idx2 = content.indexOf(marker2);

if (idx1 === -1 || idx2 === -1) {
  console.log('Markers not found!');
  process.exit(1);
}

const replacement = `
  }, [certTab]);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-[90vh] bg-white text-text-primary selection:bg-primary-blue/20 scroll-smooth">
      {/* Navigation */}
      <nav className={\`fixed top-0 w-full z-50 transition-all duration-500 \${scrolled ? 'bg-[rgba(255,255,255,0.85)] backdrop-blur-lg border-b border-slate-200 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]' : 'bg-transparent py-6'}\`}>
        <div className="container mx-auto px-8 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-baseline tracking-tighter"
            onClick={() => scrollTo('home')}
            style={{ cursor: 'pointer' }}
          >
            <span className="text-2xl font-black text-text-primary">DEVANSHI</span>
            <span className="text-[11px] font-semibold text-primary-blue tracking-[0.15em] ml-0.5 lowercase">.home</span>
          </motion.div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex gap-10 xl:gap-12 items-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <button 
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className={\`relative group text-[11px] font-bold uppercase tracking-widest transition-all duration-300 \${isActive ? 'text-primary-blue' : 'text-slate-500 hover:text-primary-blue'}\`}
                >
                  {link.name}
                  <span className={\`absolute -bottom-1.5 left-1/2 h-[2px] bg-primary-blue transition-all duration-300 transform -translate-x-1/2 \${isActive ? 'w-full' : 'w-0 group-hover:w-full'}\`}></span>
                </button>
              );
            })}
            
            {/* Resume Button */}
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="ml-2 px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
            >
              Resume
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-slate-700 hover:text-primary-blue transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 w-full z-40 bg-[rgba(255,255,255,0.95)] backdrop-blur-xl border-b border-slate-200 lg:hidden overflow-hidden shadow-2xl"
          >
            <div className="container mx-auto px-8 py-10 flex flex-col space-y-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button 
                    key={link.name}
                    onClick={() => {
                      scrollTo(link.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className={\`text-lg font-bold uppercase tracking-widest text-left transition-colors \${isActive ? 'text-primary-blue' : 'text-slate-600 hover:text-primary-blue'}\`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <button className="w-full py-4 mt-4 rounded-2xl text-sm font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center pt-20">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            `;

const newContent = content.substring(0, idx1 + marker1.length) + replacement + content.substring(idx2 + marker2.length);

fs.writeFileSync(file, newContent);
console.log('Successfully repaired App.jsx');
