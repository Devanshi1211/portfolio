const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace Projects Array
const projStartStr = `  const projects = [`;
const projEndStr = `  ];`;
const projStart = content.indexOf(projStartStr);
let projEnd = content.indexOf(projEndStr, projStart);
if(projEnd !== -1) {
  projEnd += projEndStr.length;
}

const newProjectsData = `  const projects = [
    {
      id: 1,
      title: "SevaSync AI",
      description: "AI-powered platform designed for NGOs to manage community needs efficiently. It collects data from multiple sources, prioritizes urgent cases using AI logic, and intelligently matches volunteers with tasks. Includes dashboard analytics, crisis detection, and resource allocation system.",
      tech: ["React", "JavaScript", "AI Logic", "Data Analysis", "Dashboard UI", "Volunteer Matching", "CSV Handling", "NLP (basic)", "Firebase / Backend Logic"],
      live: "https://sevasync-ai.vercel.app/",
      icon: <Activity size={24} className="text-blue-600" />
    },
    {
      id: 2,
      title: "ViralAI",
      description: "AI-based content generation platform that automates social media workflows. Helps users generate posts, captions, and structured content using AI-driven logic. Designed for scalability and smart automation.",
      tech: ["AI", "Web Application", "Automation Logic", "JavaScript", "UI/UX Design"],
      live: "https://crafton-main.vercel.app/",
      icon: <Bot size={24} className="text-blue-600" />
    },
    {
      id: 3,
      title: "Movie Recommendation System",
      description: "Built a recommendation engine using collaborative filtering and user-item interaction. Processes dataset to provide personalized movie suggestions. Includes similarity calculation and data filtering for better accuracy.",
      tech: ["Python", "Pandas", "NumPy", "Machine Learning", "Collaborative Filtering", "Cosine Similarity"],
      live: "https://devanshi1211.github.io/Movie_recommed_system/",
      icon: <Film size={24} className="text-blue-600" />
    },
    {
      id: 4,
      title: "RoyalCare Hospital Website",
      description: "A healthcare web application designed to provide hospital services online. Includes appointment booking, medicine reminders, and user-friendly navigation for patients.",
      tech: ["HTML", "CSS", "JavaScript", "Frontend Development", "UI Design"],
      live: "https://devanshi1211.github.io/hospital/",
      icon: <Layout size={24} className="text-blue-600" />
    },
    {
      id: 5,
      title: "Spam Detection System",
      description: "Developed an NLP-based spam classifier to detect unwanted messages. Used text preprocessing techniques and machine learning algorithms to improve classification accuracy.",
      tech: ["Python", "NLP", "TF-IDF", "Scikit-learn", "Logistic Regression", "Text Processing"],
      live: null,
      icon: <MailWarning size={24} className="text-blue-600" />
    },
    {
      id: 6,
      title: "AI Study Planner",
      description: "AI-based study planner that creates personalized schedules based on user habits and past performance. Helps improve productivity and time management.",
      tech: ["Python", "Streamlit", "AI Logic", "Data Analysis"],
      live: null,
      icon: <Activity size={24} className="text-blue-600" />
    },
    {
      id: 7,
      title: "SkillMap",
      description: "Data-driven system that analyzes student skills and provides career insights. Helps users understand strengths and suggests suitable career paths.",
      tech: ["Python", "Data Analysis", "Visualization", "Pandas", "Matplotlib"],
      live: null,
      icon: <Layout size={24} className="text-blue-600" />
    },
    {
      id: 8,
      title: "AI Chat Assistant",
      description: "AI-powered chatbot designed for interactive communication and assistance. Can answer queries, guide users, and support basic task automation.",
      tech: ["Python", "NLP", "Chatbot Logic", "AI Integration"],
      live: null,
      icon: <MessageSquare size={24} className="text-blue-600" />
    }
  ];`;

content = content.substring(0, projStart) + newProjectsData + content.substring(projEnd);

// Replace Projects Section HTML
const sectionRegex = /<section id="projects"[\s\S]*?<\/section>/;

const newSection = `<section id="projects" className="py-[45px] md:py-[70px] bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Portfolio</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Featured Projects</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">A showcase of my recent work in web development, AI, and data analysis.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-[400px]"
              >
                {/* Header: Icon & Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    {project.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 leading-tight line-clamp-2">{project.title}</h3>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-500 mb-4 line-clamp-3 leading-relaxed flex-shrink-0">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-6 overflow-hidden max-h-[80px]">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Button Area - Always Bottom */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  ) : (
                    <button
                      onClick={() => showToast('Demo link will be added soon.')}
                      className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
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
console.log("Projects updated!");
