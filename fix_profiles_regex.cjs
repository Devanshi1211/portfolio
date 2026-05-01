const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

const newSection = `<section id="profiles" className="py-[60px] md:py-[80px] bg-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Online Presence</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Online Profiles</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Coding Platforms & Professional Presence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {profiles.map((profile, i) => (
              <a
                key={i}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className={\`group bg-white rounded-2xl border-2 border-slate-100 p-7 shadow-sm hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center h-full \${profile.accent}\`}
              >
                {/* Soft Logo Container */}
                <div className="w-[80px] h-[80px] bg-[#F3F4F6] rounded-2xl flex items-center justify-center mb-5 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-sm p-3">
                  <img src={profile.logo} alt={profile.name} className="h-[45px] w-auto object-contain drop-shadow-sm mix-blend-multiply" />
                </div>
                
                <h3 className={\`text-[18px] font-black text-slate-900 mb-1.5 transition-colors \${profile.textAccent}\`}>
                  {profile.name}
                </h3>
                <p className="text-[13px] font-medium text-slate-500 mb-6 flex-grow">{profile.val}</p>
                
                <div className="mt-auto w-full pt-4 border-t border-slate-100">
                  <span className={\`text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center justify-center gap-1.5 transition-colors \${profile.textAccent}\`}>
                    Visit Profile <ExternalLink size={13} strokeWidth={2.5} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>`;

// Use regex to replace from {/* Profiles Section */} down to before {/* Achievements Section */}
const regex = /\{\/\*\s*Profiles Section\s*\*\/\}([\s\S]*?)\{\/\*\s*Achievements Section\s*\*\/\}/;

content = content.replace(regex, '{/* Profiles Section */}\n      ' + newSection + '\n\n      {/* Achievements Section */}');

fs.writeFileSync(file, content);
console.log("Profiles section replaced via regex!");
