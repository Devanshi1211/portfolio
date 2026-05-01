const fs = require('fs');

const file = 'src/App.jsx';
const content = fs.readFileSync(file, 'utf8');

const START_MARKER = `<section id="skills" className="py-[45px] md:py-[70px]">`;
const END_MARKER = `</section>\n\\n      {/* Experience Section */}`;

const idxStart = content.indexOf(START_MARKER);
const idxEnd = content.indexOf(END_MARKER, idxStart);

if (idxStart === -1 || idxEnd === -1) {
  console.log('START:', idxStart, 'END:', idxEnd);
  console.log('Markers not found!');
  process.exit(1);
}

const newSection = `<section id="skills" className="py-[45px] md:py-[70px] bg-[#f8faff]">
        <div className="max-w-[1180px] mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-3">Expertise</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-4">Skills</h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">Technical Expertise & Professional Strengths</p>
          </div>

          {/* ── PART 1: TECHNICAL SKILLS ── */}
          <div className="mb-16">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary-blue mb-8 flex items-center gap-3">
              <span className="h-px flex-1 bg-blue-100"></span>
              Technical Skills
              <span className="h-px flex-1 bg-blue-100"></span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Programming",
                  icon: "💻",
                  skills: ["Python", "SQL"]
                },
                {
                  title: "Data Analysis",
                  icon: "📊",
                  skills: ["Data Cleaning", "EDA", "Data Transformation"]
                },
                {
                  title: "Libraries",
                  icon: "📦",
                  skills: ["Pandas", "NumPy"]
                },
                {
                  title: "Data Visualization",
                  icon: "📈",
                  skills: ["Power BI", "Matplotlib", "Excel"]
                },
                {
                  title: "Machine Learning",
                  icon: "🤖",
                  skills: ["Scikit-learn", "Supervised Learning", "Regression", "Classification", "Feature Engineering", "Model Evaluation"]
                },
                {
                  title: "Tools & Platforms",
                  icon: "🛠️",
                  skills: ["Jupyter Notebook", "Git", "GitHub", "Streamlit", "React"]
                },
                {
                  title: "AI / Other",
                  icon: "🧠",
                  skills: ["OpenCV", "NLP", "TF-IDF"]
                }
              ].map((cat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl">{cat.icon}</span>
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-700">{cat.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, si) => (
                      <span
                        key={si}
                        className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 hover:border-blue-300 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── PART 2: SOFT SKILLS ── */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-primary-blue mb-8 flex items-center gap-3">
              <span className="h-px flex-1 bg-blue-100"></span>
              Soft Skills
              <span className="h-px flex-1 bg-blue-100"></span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: "🧩", name: "Problem Solving", desc: "Break complex problems into simple, elegant solutions." },
                { icon: "🏆", name: "Team Leadership", desc: "Led project teams in Code Unnati and Google hackathon." },
                { icon: "🗣️", name: "Communication", desc: "Clear and concise during teamwork and presentations." },
                { icon: "🤝", name: "Teamwork", desc: "Comfortable collaborating in technical and hackathon teams." },
                { icon: "⏱️", name: "Time Management", desc: "Balances academics, projects, and coding practice effectively." },
                { icon: "⚡", name: "Adaptability", desc: "Learns new tools and technologies quickly and confidently." },
                { icon: "📚", name: "Quick Learning", desc: "Continuously improves through projects and certifications." },
                { icon: "🎤", name: "Presentation Skills", desc: "Presented research and technical work confidently." }
              ].map((soft, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="group bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 transition-all duration-300 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl mb-4 group-hover:bg-blue-100 transition-colors">
                    {soft.icon}
                  </div>
                  <h4 className="text-sm font-black text-slate-800 mb-1.5 group-hover:text-primary-blue transition-colors">{soft.name}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{soft.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>`;

const newContent = content.substring(0, idxStart) + newSection + `\n\\n      {/* Experience Section */}` + content.substring(idxEnd + END_MARKER.length);

fs.writeFileSync(file, newContent);
console.log('Skills section updated successfully!');
