const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Update Hackathons Section HTML
const secRegex = /\{\/\*\s*Hackathons Section\s*\*\/\}([\s\S]*?)\{\/\*\s*Contact Section\s*\*\/\}/;

const newSection = `<section id="hackathons" className="py-[80px] md:py-[100px] bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1200px]">
          <div className="text-center mb-20">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Innovation</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Hackathons</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Participating in high-intensity coding competitions and innovation challenges.</p>
          </div>

          <div className="relative max-w-[1000px] mx-auto">
            {/* Ultra-thin vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#E5E7EB] -translate-x-1/2 hidden md:block"></div>
            
            <div className="space-y-16 md:space-y-24">
              {hackathons.map((hack, idx) => {
                const isLeft = idx % 2 === 0;
                let dotClass = "w-3 h-3 border-2 border-blue-400 bg-white";
                let badgeClass = "bg-slate-100 text-slate-600 border-slate-200";
                let cardClass = "bg-white border-slate-100 shadow-sm";

                if (hack.status === 'Ongoing') {
                  dotClass = "w-3 h-3 border-2 border-blue-500 bg-white shadow-[0_0_8px_rgba(59,130,246,0.3)]";
                  badgeClass = "bg-blue-50 text-blue-600 border-blue-100 font-bold";
                  cardClass = "bg-white border-blue-50 shadow-[0_4px_20px_rgba(59,130,246,0.06)] hover:shadow-[0_10px_30px_rgba(59,130,246,0.12)]";
                } else if (hack.status === 'Finalist') {
                  dotClass = "w-4 h-4 border-2 border-amber-400 bg-white shadow-[0_0_12px_rgba(251,191,36,0.4)]";
                  badgeClass = "bg-gradient-to-r from-amber-400 to-orange-400 text-white border-transparent font-black shadow-[0_2px_10px_rgba(251,191,36,0.3)]";
                  cardClass = "bg-white border-amber-50 shadow-[0_4px_20px_rgba(251,191,36,0.06)] hover:shadow-[0_10px_30px_rgba(251,191,36,0.12)]";
                }

                return (
                  <div key={idx} className={\`relative flex flex-col md:flex-row \${isLeft ? 'md:flex-row-reverse' : ''} items-start md:items-center\`}>
                    {/* Perfect Center Dot */}
                    <div className={\`absolute left-4 md:left-1/2 \${dotClass} rounded-full -translate-x-1/2 z-10 transition-all duration-300\`}></div>

                    {/* Content Card with Symmetry */}
                    <div className={\`w-full md:w-[46%] \${isLeft ? 'md:pr-10' : 'md:pl-10'} ml-10 md:ml-0\`}>
                      <motion.div
                        initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ y: -6 }}
                        className={\`group \${cardClass} p-6 md:p-10 rounded-[32px] border transition-all duration-300 ease-out z-20\`}
                      >
                        <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-6">
                          <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight tracking-tight">{hack.title}</h3>
                          <span className={\`text-[10px] uppercase tracking-widest px-4 py-2 rounded-full border-2 shrink-0 \${badgeClass}\`}>
                            {hack.status}
                          </span>
                        </div>

                        <p className="text-[15px] font-medium text-slate-500 mb-6 leading-relaxed max-w-md">
                          {hack.desc}
                        </p>

                        {hack.bullets && (
                          <div className="space-y-3 mb-8 bg-slate-50/40 p-5 rounded-2xl border border-slate-100/50">
                            {hack.bullets.map((b, i) => (
                              <div key={i} className="text-[13px] font-bold text-slate-600 flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                                {b}
                              </div>
                            ))}
                          </div>
                        )}

                        {hack.note && (
                          <div className="flex items-center gap-2 mb-6 text-[11px] font-black uppercase tracking-widest text-slate-400">
                             <CheckCircle size={14} /> {hack.note}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2.5">
                          {hack.tags.map((tag, i) => (
                            <span key={i} className="text-[11px] font-black uppercase tracking-wider text-slate-400 bg-white px-3 py-1.5 rounded-xl border border-slate-100 group-hover:border-blue-100 group-hover:text-blue-500 transition-all">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>\n\n      {/* Contact Section */}`;

content = content.replace(secRegex, '{/* Hackathons Section */}\n      ' + newSection.replace('\n\n      {/* Contact Section */}', '') + '\n\n      {/* Contact Section */}');

fs.writeFileSync(file, content);
console.log("Hackathons section refined!");
