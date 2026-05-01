const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace Projects Section HTML
const sectionRegex = /<section id="projects"[\s\S]*?<\/section>/;

const newSection = `<section id="projects" className="py-[45px] md:py-[70px] bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Portfolio</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Projects</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">A showcase of my recent work in web development, AI, and data analysis.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={\`group relative rounded-2xl p-7 flex flex-col h-[420px] transition-all duration-300 ease-out z-10 \${
                  project.featured 
                    ? 'bg-white border border-blue-200/50 shadow-[0_8px_30px_rgb(59,130,246,0.15),0_0_0_1px_rgba(59,130,246,0.2)] hover:shadow-[0_12px_40px_rgb(59,130,246,0.25),0_0_0_2px_rgba(59,130,246,0.4)] hover:-translate-y-1.5' 
                    : 'bg-white border border-slate-200 shadow-md hover:shadow-[0_15px_35px_rgb(0,0,0,0.08)] hover:border-blue-200 hover:-translate-y-1.5'
                }\`}
              >
                {/* Soft Gradient Border for Featured (using pseudo element trick) */}
                {project.featured && (
                  <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-blue-400/30 via-indigo-400/20 to-transparent opacity-50 blur-[2px]"></div>
                )}

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.3)]">
                    Featured
                  </div>
                )}

                {/* Header: Icon & Title */}
                <div className="flex items-center gap-4 mb-5 shrink-0 h-[48px]">
                  <div className={\`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 \${project.featured ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600'}\`}>
                    {React.cloneElement(project.icon, { size: 28, strokeWidth: 2, className: "" })}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 leading-tight line-clamp-2">{project.title}</h3>
                </div>

                {/* Description */}
                <p className="text-[14px] text-slate-600 mb-6 line-clamp-3 leading-[1.6] shrink-0 h-[67px]">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6 h-[56px] content-start overflow-hidden shrink-0">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50/80 px-2.5 py-1 rounded-md border border-blue-100/50 group-hover:bg-blue-50 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Button Area - Always Bottom */}
                <div className="mt-auto pt-5 border-t border-slate-100/80">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-11 rounded-xl text-xs font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.45)] hover:-translate-y-0.5"
                    >
                      Live Demo <ExternalLink size={14} strokeWidth={2.5} />
                    </a>
                  ) : (
                    <button
                      onClick={() => showToast('Demo link will be added soon.')}
                      className="w-full h-11 rounded-xl text-xs font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-blue-600/85 text-white hover:bg-blue-600 shadow-[0_4px_10px_rgba(37,99,235,0.2)] hover:shadow-[0_6px_16px_rgba(37,99,235,0.3)] hover:-translate-y-0.5 backdrop-blur-sm"
                    >
                      Demo Coming Soon
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>`;

content = content.replace(sectionRegex, newSection);

fs.writeFileSync(file, content);
console.log("Projects section polished!");
