const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace personalAchievements array
const achStartStr = `  const personalAchievements = [`;
const achEndStr = `  ];`;
const achStart = content.indexOf(achStartStr);
let achEnd = content.indexOf(achEndStr, achStart);
if(achEnd !== -1) achEnd += achEndStr.length;

const newAchData = `  const personalAchievements = [
    { 
      id: 1, 
      title: "Best Research Award", 
      desc: "Received Best Research Award for analyzing the impact of overtime study hours on academic performance using machine learning regression techniques.",
      details: ["Applied ML regression models (SVR, Linear Regression)", "Analyzed real-world student data", "Identified negative impact of excessive study hours on performance"],
      tags: ["Machine Learning", "Research", "Data Analysis"],
      icon: <Star />,
      isTop: true,
      cat: 'Research'
    },
    { id: 2, title: "Mathematics Competition Winner", desc: "Secured 1st position in Mathematics competition, showing analytical thinking and problem-solving ability.", icon: <Award />, cat: 'Academic' },
    { id: 3, title: "Research Paper Presentation", desc: "Presented ML-based research on student performance and behavioral data analysis.", icon: <FileText />, cat: 'Academic' },
    { id: 4, title: "1st Prize – Badminton", desc: "Achieved 1st position in badminton at Sigma University Sports, showing focus and discipline.", icon: <Trophy />, cat: 'Sports' },
    { id: 5, title: "Runner-Up – Kho Kho", desc: "Secured runner-up position in Kho Kho, demonstrating teamwork and coordination.", icon: <Zap />, cat: 'Sports' },
    { id: 6, title: "Tech Mahindra Internship Experience", desc: "Worked on data extraction, computer vision, and ML-based systems using Python and OpenCV.", icon: <Briefcase />, cat: 'Technical' },
    { id: 7, title: "900+ Coding Problems Solved", desc: "Solved 900+ problems across LeetCode, CodeChef, GFG, HackerRank, Code360, and InterviewBit.", impact: "DSA 437+ | CP 416+ | Fundamentals 15+", icon: <Code />, cat: 'Technical' },
    { id: 8, title: "Built AI/ML Project Portfolio", desc: "Developed multiple real-world projects in Machine Learning, NLP, Computer Vision, and Data Analytics.", icon: <Rocket />, cat: 'Technical' },
    { id: 9, title: "Google Solution Challenge 2026", desc: "Working on SevaSync AI, an AI-powered smart resource allocation platform for social impact.", impact: "Status: Ongoing", icon: <Globe />, cat: 'Hackathon' },
    { id: 10, title: "Gandhinagar Craftathon 2026", desc: "Participated in a 2-day offline hackathon focused on rapid prototyping and teamwork.", impact: "Proof: ID card verified", icon: <Target />, cat: 'Hackathon' }
  ];`;

content = content.substring(0, achStart) + newAchData + content.substring(achEnd);

// Replace the achievements HTML section
const secRegex = /<section id="achievements"[\s\S]*?<\/section>/;

const newSection = `<section id="achievements" className="py-[60px] md:py-[80px] bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Recognition</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Achievements</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Awards, competitions, and professional milestones.</p>
          </div>

          <div className="max-w-[1080px] mx-auto">
            {/* Top Achievement (Featured) */}
            {personalAchievements.filter(a => a.isTop).map(ach => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="w-full bg-gradient-to-br from-blue-50 via-white to-blue-50/50 rounded-[24px] border border-blue-200/60 shadow-[0_8px_30px_rgb(59,130,246,0.12)] p-8 md:p-10 mb-8 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center group hover:shadow-[0_12px_40px_rgb(59,130,246,0.18)] transition-all duration-300"
              >
                {/* Decorative Star/Gold Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 blur-[80px] -z-10 rounded-full mix-blend-multiply"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 blur-[80px] -z-10 rounded-full mix-blend-multiply"></div>

                <div className="shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl flex items-center justify-center text-amber-500 shadow-sm border border-amber-200/50 group-hover:scale-105 transition-transform duration-300">
                    <Star size={40} fill="currentColor" strokeWidth={1.5} />
                  </div>
                </div>

                <div className="flex-grow text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-3 shadow-sm border border-amber-200/50">
                    Top Achievement
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">{ach.title}</h3>
                  <p className="text-[15px] font-medium text-slate-600 mb-5 leading-relaxed max-w-3xl">
                    {ach.desc}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {ach.details.map((detail, idx) => (
                      <li key={idx} className="text-[13.5px] font-medium text-slate-600 flex items-center gap-2 justify-center md:justify-start">
                        <CheckCircle size={14} className="text-blue-500 shrink-0" /> {detail}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    {ach.tags.map((tag, idx) => (
                      <span key={idx} className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-white border border-blue-200 px-3 py-1.5 rounded-lg shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Grid for Small Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalAchievements.filter(a => !a.isTop).map((ach, idx) => {
                let badgeColor = "bg-slate-50 text-slate-600 border-slate-200 group-hover:border-slate-400";
                let hoverColor = "hover:border-slate-300";
                
                if (ach.cat === 'Academic') {
                  badgeColor = "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-100 group-hover:border-blue-200";
                  hoverColor = "hover:border-blue-400 hover:shadow-[0_8px_25px_rgba(59,130,246,0.15)]";
                } else if (ach.cat === 'Sports') {
                  badgeColor = "bg-green-50 text-green-600 border-green-100 group-hover:bg-green-100 group-hover:border-green-200";
                  hoverColor = "hover:border-green-400 hover:shadow-[0_8px_25px_rgba(34,197,94,0.15)]";
                } else if (ach.cat === 'Technical') {
                  badgeColor = "bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-100 group-hover:border-purple-200";
                  hoverColor = "hover:border-purple-400 hover:shadow-[0_8px_25px_rgba(168,85,247,0.15)]";
                } else if (ach.cat === 'Hackathon') {
                  badgeColor = "bg-orange-50 text-orange-600 border-orange-100 group-hover:bg-orange-100 group-hover:border-orange-200";
                  hoverColor = "hover:border-orange-400 hover:shadow-[0_8px_25px_rgba(249,115,22,0.15)]";
                }

                return (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={\`group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col h-[230px] transition-all duration-300 ease-out hover:-translate-y-1.5 \${hoverColor}\`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                        {React.cloneElement(ach.icon, { size: 20, strokeWidth: 2 })}
                      </div>
                      <span className={\`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border transition-colors \${badgeColor}\`}>
                        {ach.cat}
                      </span>
                    </div>

                    <h4 className="text-[15px] font-bold text-slate-800 leading-tight mb-2 line-clamp-2">{ach.title}</h4>
                    <p className="text-[13px] text-slate-500 font-medium leading-relaxed line-clamp-3 mb-4">
                      {ach.desc}
                    </p>

                    {ach.impact && (
                      <div className="mt-auto pt-4 border-t border-slate-100/80">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{ach.impact}</p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>`;

content = content.replace(secRegex, newSection);
fs.writeFileSync(file, content);
console.log("Achievements section upgraded!");
