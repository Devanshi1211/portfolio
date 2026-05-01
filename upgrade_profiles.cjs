const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace Profiles Array
const profilesStartStr = `  const profiles = [`;
const profilesEndStr = `  ];`;
// I will just use regex to match profiles array accurately
const pStartRegex = /const profiles = \[\s*\{ name: "GitHub"[\s\S]*?\];/;

const newProfilesData = `const profiles = [
    { name: "GitHub", val: "Code repositories & projects", logo: "/github_logo.svg", link: "https://github.com/Devanshi1211", accent: "group-hover:border-slate-900 group-hover:shadow-[0_8px_20px_rgba(15,23,42,0.15)]", textAccent: "group-hover:text-slate-900" },
    { name: "LinkedIn", val: "Professional network", logo: "/linkedin_logo.svg", link: "https://www.linkedin.com/in/devanshi1211/", accent: "group-hover:border-blue-600 group-hover:shadow-[0_8px_20px_rgba(37,99,235,0.15)]", textAccent: "group-hover:text-blue-600" },
    { name: "LeetCode", val: "DSA & problem solving", logo: "/leetcode.webp", link: "https://leetcode.com/u/o4Bsx3WOjv/", accent: "group-hover:border-orange-500 group-hover:shadow-[0_8px_20px_rgba(249,115,22,0.15)]", textAccent: "group-hover:text-orange-500" },
    { name: "CodeChef", val: "Competitive programming", logo: "/chef.webp", link: "https://www.codechef.com/users/devanshiis2005", accent: "group-hover:border-amber-700 group-hover:shadow-[0_8px_20px_rgba(180,83,9,0.15)]", textAccent: "group-hover:text-amber-700" },
    { name: "Coding Ninjas", val: "Learning & coding practice", logo: "/coding_ninja.jpeg", link: "https://www.naukri.com/code360/profile/15d930a2-a8d9-4253-87aa-39036c236bed", accent: "group-hover:border-orange-600 group-hover:shadow-[0_8px_20px_rgba(234,88,12,0.15)]", textAccent: "group-hover:text-orange-600" },
    { name: "GeeksforGeeks", val: "DSA & articles", logo: "/gfg.jpeg", link: "https://www.geeksforgeeks.org/profile/dc391eh1p", accent: "group-hover:border-green-600 group-hover:shadow-[0_8px_20px_rgba(22,163,74,0.15)]", textAccent: "group-hover:text-green-600" },
    { name: "Codolio", val: "Coding profile analytics", logo: "/icons.svg", link: "https://codolio.com/profile/devu1211", accent: "group-hover:border-blue-500 group-hover:shadow-[0_8px_20px_rgba(59,130,246,0.15)]", textAccent: "group-hover:text-blue-500" }
  ];`;

content = content.replace(pStartRegex, newProfilesData);

// Replace Profiles Section HTML
const secRegex = /<section id="profiles"[\s\S]*?<\/section>/;

const newSection = `<section id="profiles" className="py-[60px] md:py-[80px] bg-slate-50">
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
                <div className="w-[80px] h-[80px] bg-[#F3F4F6] rounded-2xl flex items-center justify-center mb-5 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-sm">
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

content = content.replace(secRegex, newSection);

fs.writeFileSync(file, content);
console.log("Profiles section upgraded!");
