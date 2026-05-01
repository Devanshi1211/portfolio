const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Replace Profiles Array
const profilesStartStr = `  const profiles = [`;
const profilesEndStr = `  ];`;
const pStart = content.indexOf(profilesStartStr);
let pEnd = content.indexOf(profilesEndStr, pStart);
if (pEnd !== -1) pEnd += profilesEndStr.length;

const newProfilesData = `  const profiles = [
    { name: "GitHub", val: "Code repositories & projects", logo: "/github_logo.svg", link: "https://github.com/Devanshi1211" },
    { name: "LinkedIn", val: "Professional network", logo: "/linkedin_logo.svg", link: "https://www.linkedin.com/in/devanshi1211/" },
    { name: "LeetCode", val: "DSA & problem solving", logo: "/leetcode.webp", link: "https://leetcode.com/u/o4Bsx3WOjv/" },
    { name: "CodeChef", val: "Competitive programming", logo: "/chef.webp", link: "https://www.codechef.com/users/devanshiis2005" },
    { name: "Coding Ninjas", val: "Learning & coding practice", logo: "/coding_ninja.jpeg", link: "https://www.naukri.com/code360/profile/15d930a2-a8d9-4253-87aa-39036c236bed" },
    { name: "GeeksforGeeks", val: "DSA & articles", logo: "/gfg.jpeg", link: "https://www.geeksforgeeks.org/profile/dc391eh1p" },
    { name: "Codolio", val: "Coding profile analytics", logo: "/icons.svg", link: "https://codolio.com/profile/devu1211" } // using fallback or general icon
  ];`;

if (pStart !== -1 && pEnd !== -1) {
  content = content.substring(0, pStart) + newProfilesData + content.substring(pEnd);
}

// 2. Replace Profiles Section HTML
const secRegex = /<div id="profiles"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/; // Need to be careful. Let's just find <div id="profiles" to the end of that section.
// Actually, it's easier to find the string and replace.
const profSecStartStr = `\n      {/* Profiles Section */}`;
const profSecEndStr = `\n      {/* Contact Section */}`;

const pSecStart = content.indexOf(profSecStartStr);
const pSecEnd = content.indexOf(profSecEndStr, pSecStart);

const newProfileSection = `\n      {/* Profiles Section */}
      <section id="profiles" className="py-[45px] md:py-[70px] bg-slate-50">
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
                className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-blue-400 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center h-full"
              >
                <div className="h-[60px] flex items-center justify-center mb-4 shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <img src={profile.logo} alt={profile.name} className="h-[40px] w-auto object-contain" />
                </div>
                <h3 className="text-[17px] font-black text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">{profile.name}</h3>
                <p className="text-xs font-semibold text-slate-500 mb-5">{profile.val}</p>
                <div className="mt-auto w-full pt-4 border-t border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 group-hover:text-blue-700 transition-colors flex items-center justify-center gap-1.5">
                    Visit Profile <ExternalLink size={12} strokeWidth={2.5} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>`;

if (pSecStart !== -1 && pSecEnd !== -1) {
  content = content.substring(0, pSecStart) + newProfileSection + content.substring(pSecEnd);
}

fs.writeFileSync(file, content);
console.log("Profiles updated!");
