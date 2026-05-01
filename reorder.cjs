const fs = require('fs');
const lines = fs.readFileSync('src/App.jsx', 'utf8').split('\n');

const getBlock = (start, end) => lines.slice(start - 1, end).join('\n');

const preHome = getBlock(1, 519);
const home = getBlock(520, 610);
const about = getBlock(611, 643);
const projects = getBlock(644, 767);
const resume = getBlock(768, 887);
const profiles = getBlock(888, 916);
const certificates = getBlock(917, 1000);
const badges = getBlock(1001, 1067);
const experience = getBlock(1068, 1172);
const achievements = getBlock(1173, 1281);
const hackathons = getBlock(1282, 1326);
const contactFooter = getBlock(1327, lines.length);

// 1. Convert About -> merge to Home (remove <section id="about"> to just be a div)
let newAbout = about.replace('<section id="about"', '<div id="about"').replace('</section>', '</div>');

// 2. Split resume into education and skills
// Education is currently lines 789 - 808
// Technical skills is 810 - 860
// Professional skills is 862 - 881
// Wait, I will just rewrite the resume section entirely to split it into two sections:
const educationContent = `
      {/* Education Section */}
      <section id="education" className="py-32 bg-light-bg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-4">Academic Background</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary">Education Quality</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="max-w-2xl mx-auto">
              <div className="space-y-8 relative before:absolute before:left-0 before:top-2 before:bottom-0 before:w-1 before:bg-border">
                 {education.map((edu, i) => (
                   <div key={i} className="pl-8 relative before:absolute before:left-[-6px] before:top-4 before:w-3 before:h-3 before:bg-primary-blue before:rounded-full">
                      <div className="bg-white p-8 rounded-2xl border border-border hover:shadow-3d transition-all group">
                         <div className="flex justify-between items-start mb-4">
                            <h4 className="font-bold text-lg group-hover:text-primary-blue transition-colors text-text-primary">{edu.title}</h4>
                            <span className="px-3 py-1 bg-primary-blue/5 text-primary-blue text-[10px] font-black rounded-lg">{edu.period}</span>
                         </div>
                         <div className="text-sm text-text-secondary mb-2">{edu.inst}</div>
                         <div className="text-sm font-black text-primary-blue">{edu.result}</div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </section>
`;

const skillsContent = `
      {/* Skills Section */}
      <section id="skills" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-4">Technical Expertise</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary">My Skills</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 p-10 bg-white rounded-[2rem] border border-border shadow-sm items-start">
              {/* Left Side: Progress Bars (Main Skills) */}
              <div className="space-y-10">
                <h3 className="text-sm font-black uppercase tracking-widest text-text-primary mb-6">Core Technical Skills</h3>
                {mainTechnicalSkills.map((skill, i) => (
                  <div key={i} className="space-y-4">
                     <div className="flex justify-between items-end">
                        <span className="text-xs font-black uppercase tracking-widest text-text-secondary">{skill.name}</span>
                        <span className="text-xs font-black text-text-secondary">{skill.val}%</span>
                     </div>
                     <div className="w-full h-2.5 bg-light-bg rounded-full overflow-hidden border border-border p-0.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: \`\${skill.val}%\` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-primary-blue rounded-full relative shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                        >
                           <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/30"></div>
                        </motion.div>
                     </div>
                  </div>
                ))}
              </div>

              {/* Right Side: Skill Tags by Category */}
              <div className="space-y-8">
                {technicalSkillCategories.map((category, idx) => (
                  <div key={idx}>
                    <h4 className="text-xs font-black uppercase tracking-widest text-text-primary mb-4 pb-2 border-b border-slate-100">{category.title}</h4>
                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill, sIdx) => {
                        const isMainSkill = mainTechnicalSkills.some(main => main.name === skill);
                        return (
                          <span 
                            key={sIdx} 
                            className={\`px-4 py-2 rounded-xl text-[11px] font-bold transition-all \${
                              isMainSkill 
                                ? 'bg-primary-blue/10 text-primary-blue border border-primary-blue/30' 
                                : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                            }\`}
                          >
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
`;

let newProfiles = profiles.replace('<section id="profiles"', '<div id="profiles"').replace('</section>', '</div>');

// Reassemble based on desired order
const finalContent = [
  preHome,
  home,
  newAbout,       // Merge into Home basically
  educationContent, // 2. Education
  skillsContent,    // 3. Skills
  experience,     // 4. Experience
  projects,       // 5. Projects
  certificates,   // 6. Certificates
  badges,         // 7. Coding Badges
  newProfiles,    // Merged into badges effectively
  achievements,   // 8. Achievements
  hackathons,     // 9. Hackathons
  contactFooter   // 10. Contact + 11. Footer
].join('\\n');

fs.writeFileSync('src/App.jsx', finalContent);
console.log("Successfully reordered App.jsx");
