const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace hackathons array
const hackStartStr = `  const hackathons = [`;
const hackEndStr = `  ];`;
const hackStart = content.indexOf(hackStartStr);
let hackEnd = content.indexOf(hackEndStr, hackStart);
if(hackEnd !== -1) hackEnd += hackEndStr.length;

const newHackData = `  const hackathons = [
    { 
      title: "Google Solution Challenge 2026", 
      status: "Ongoing", 
      desc: "Currently building SevaSync AI, an AI-powered Smart Resource Allocation System designed to solve real-world social impact problems using machine learning and data-driven decision making.",
      tags: ["AI", "ML", "Social Impact", "MVP"],
      glow: true
    },
    { 
      title: "Gandhinagar Craftathon 2026", 
      status: "Finalist", 
      desc: "Selected as a Finalist in a 2-day offline hackathon focused on real-world problem solving, rapid prototyping, and innovation. Collaborated in a team environment to build impactful solutions under time constraints.",
      bullets: [
        "Built real-world solution under time pressure",
        "Worked in team-based competitive environment",
        "Focus on rapid development & innovation"
      ],
      tags: ["Hackathon", "Teamwork", "Innovation", "Rapid Development"],
      note: "Participation verified via ID card",
      important: true
    }
  ];`;

content = content.substring(0, hackStart) + newHackData + content.substring(hackEnd);

// Replace Hackathons HTML
const secRegex = /\{\/\*\s*Hackathons Section\s*\*\/\}([\s\S]*?)\{\/\*\s*Contact Section\s*\*\/\}/;

const newSection = `<section id="hackathons" className="py-[60px] md:py-[80px] bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Innovation</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Hackathons</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Participating in high-intensity coding competitions and innovation challenges.</p>
          </div>

          <div className="relative max-w-[900px] mx-auto">
            {/* Thinner vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-slate-100 -translate-x-1/2 hidden md:block"></div>
            
            <div className="space-y-12 md:space-y-16">
              {hackathons.map((hack, idx) => {
                const isLeft = idx % 2 === 0;
                let badgeClass = "bg-slate-100 text-slate-600 border-slate-200";
                let glowClass = "";

                if (hack.status === 'Ongoing') {
                  badgeClass = "bg-blue-50 text-blue-600 border-blue-100 shadow-[0_0_12px_rgba(37,99,235,0.1)]";
                  if (hack.glow) glowClass = "shadow-[0_0_30px_rgba(59,130,246,0.08)]";
                } else if (hack.status === 'Finalist') {
                  badgeClass = "bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 border-amber-200/50 shadow-sm";
                }

                return (
                  <div key={idx} className={\`relative flex flex-col md:flex-row \${isLeft ? 'md:flex-row-reverse' : ''} items-start md:items-center gap-8 md:gap-0\`}>
                    {/* Timeline Node */}
                    <div className={\`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 bg-white -translate-x-1/2 z-10 transition-all duration-300 \${
                      hack.important ? 'w-6 h-6 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.4)]' : 'border-blue-400'
                    }\`}></div>

                    {/* Content Card */}
                    <div className={\`w-full md:w-[45%] \${isLeft ? 'md:pr-12' : 'md:pl-12'} ml-10 md:ml-0\`}>
                      <motion.div
                        initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ y: -5 }}
                        className={\`group bg-white p-6 md:p-8 rounded-[24px] border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 \${glowClass}\`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xl md:text-2xl font-black text-slate-800 leading-tight pr-4">{hack.title}</h3>
                          <span className={\`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border shrink-0 \${badgeClass}\`}>
                            {hack.status}
                          </span>
                        </div>

                        <p className="text-[14px] font-medium text-slate-600 mb-5 leading-relaxed">
                          {hack.desc}
                        </p>

                        {hack.bullets && (
                          <ul className="space-y-2 mb-6 bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">
                            {hack.bullets.map((b, i) => (
                              <li key={i} className="text-[13px] font-semibold text-slate-600 flex items-start gap-2">
                                <Check size={14} className="text-blue-500 mt-0.5 shrink-0" /> {b}
                              </li>
                            ))}
                          </ul>
                        )}

                        {hack.note && (
                          <p className="text-[11px] font-bold text-slate-400 italic mb-4">
                             {hack.note}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-2">
                          {hack.tags.map((tag, i) => (
                            <span key={i} className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 group-hover:border-blue-100 group-hover:text-blue-600 transition-colors">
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
console.log("Hackathons section upgraded!");
