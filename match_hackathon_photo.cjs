const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace Hackathons HTML
const secRegex = /\{\/\*\s*Hackathons Section\s*\*\/\}([\s\S]*?)\{\/\*\s*Contact Section\s*\*\/\}/;

const newSection = `<section id="hackathons" className="py-[60px] md:py-[100px] bg-white">
        <div className="container mx-auto px-6 max-w-[1100px]">
          <div className="relative pl-12 md:pl-20">
            {/* Timeline Line on Left */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[1.5px] bg-slate-100"></div>
            
            <div className="space-y-12">
              {hackathons.map((hack, idx) => {
                let badgeClass = "text-slate-800 font-black";
                let dotClass = "border-blue-600";
                
                if (hack.status === 'Ongoing') {
                  badgeClass = "text-slate-800 font-black uppercase";
                } else if (hack.status === 'Finalist' || hack.status === 'Participant') {
                  badgeClass = "bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full font-black uppercase";
                }

                return (
                  <div key={idx} className="relative">
                    {/* Double Circle Dot */}
                    <div className="absolute -left-[30px] md:-left-[54px] top-8 flex items-center justify-center">
                       <div className="w-5 h-5 rounded-full border-[3px] border-blue-600 bg-white flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                       </div>
                    </div>

                    {/* Card matched to Photo */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="bg-white rounded-[3rem] border border-slate-100 p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.08)] transition-all duration-500"
                    >
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-8">
                        <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">{hack.title}</h3>
                        <span className={\`text-[11px] tracking-widest shrink-0 mt-2 \${badgeClass}\`}>
                          {hack.status}
                        </span>
                      </div>

                      <p className="text-[16px] md:text-[18px] font-medium text-slate-500 mb-10 leading-relaxed">
                        {hack.desc}
                      </p>

                      {hack.bullets && (
                        <div className="mb-10 space-y-3">
                           {hack.bullets.map((b, i) => (
                             <div key={i} className="text-[15px] font-bold text-slate-600 flex items-start gap-3">
                               <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                               {b}
                             </div>
                           ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-3">
                        {hack.tags.map((tag, i) => (
                          <span key={i} className="text-[12px] font-black uppercase tracking-widest text-slate-500 bg-white px-5 py-2.5 rounded-2xl border border-slate-100">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {hack.note && (
                        <div className="mt-8">
                           <span className="bg-slate-50 text-slate-400 text-[11px] font-black uppercase tracking-widest px-5 py-2.5 rounded-2xl border border-slate-100">
                             {hack.note}
                           </span>
                        </div>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>`;

content = content.replace(secRegex, '{/* Hackathons Section */}\n      ' + newSection + '\n\n      {/* Contact Section */}');

fs.writeFileSync(file, content);
console.log("Hackathons section matched to photo!");
