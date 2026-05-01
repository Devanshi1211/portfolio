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
      description: "AI-powered platform designed for NGOs to manage community needs efficiently. It collects data from multiple sources, prioritizes urgent cases using AI logic, and intelligently matches volunteers with tasks.",
      features: [
        "AI-based urgency detection",
        "Volunteer-task matching system",
        "Real-time dashboard insights"
      ],
      metric: "Handles multi-source data processing",
      tech: ["React", "Python", "AI", "Dashboard", "NLP"],
      live: "https://sevasync-ai.vercel.app/",
      icon: <Activity size={26} className="text-blue-600" />,
      tier: "featured"
    },
    {
      id: 2,
      title: "ViralAI",
      description: "AI-based content generation platform that automates social media workflows. Helps users generate posts, captions, and structured content using AI-driven logic for scalability.",
      features: [
        "Automated content generation",
        "Smart scheduling workflows",
        "AI-driven text structuring"
      ],
      metric: "Optimized for scalable automation",
      tech: ["AI", "Web App", "Automation", "JavaScript"],
      live: "https://crafton-main.vercel.app/",
      icon: <Bot size={26} className="text-blue-600" />,
      tier: "strong"
    },
    {
      id: 3,
      title: "Movie Recommendation System",
      description: "Built a recommendation engine using collaborative filtering and user-item interaction. Processes dataset to provide highly personalized movie suggestions.",
      features: [
        "Collaborative filtering logic",
        "Cosine similarity calculation",
        "Data filtering techniques"
      ],
      metric: "Optimized recommendation accuracy",
      tech: ["Python", "Pandas", "Machine Learning", "Recommendation"],
      live: "https://devanshi1211.github.io/Movie_recommed_system/",
      icon: <Film size={26} className="text-blue-600" />,
      tier: "strong"
    },
    {
      id: 4,
      title: "RoyalCare Hospital Website",
      description: "A healthcare web application designed to provide hospital services online. Includes appointment booking, medicine reminders, and a user-friendly patient interface.",
      features: [
        "Online appointment booking",
        "Medicine reminder system",
        "Intuitive patient navigation"
      ],
      metric: "Interactive UI with real-time updates",
      tech: ["HTML", "CSS", "JavaScript", "Frontend"],
      live: "https://devanshi1211.github.io/hospital/",
      icon: <Layout size={26} className="text-blue-600" />,
      tier: "strong"
    },
    {
      id: 5,
      title: "Spam Detection System",
      description: "Developed an NLP-based spam classifier to detect unwanted messages. Implemented text preprocessing techniques and machine learning algorithms.",
      features: [
        "TF-IDF vectorization",
        "Logistic regression modeling",
        "Advanced text preprocessing"
      ],
      metric: "Built using real SMS dataset",
      tech: ["Python", "NLP", "Scikit-learn", "Classification"],
      live: null,
      icon: <MailWarning size={26} className="text-blue-600" />,
      tier: "normal"
    },
    {
      id: 6,
      title: "AI Study Planner",
      description: "AI-based study planner that creates personalized schedules based on user habits and past performance to maximize productivity.",
      features: [
        "Personalized schedule generation",
        "Habit tracking integration",
        "Performance-based adjustments"
      ],
      metric: "Automated time management",
      tech: ["Python", "Streamlit", "AI", "Data Analysis"],
      live: null,
      icon: <BookOpen size={26} className="text-blue-600" />,
      tier: "normal"
    },
    {
      id: 7,
      title: "SkillMap",
      description: "Data-driven system that analyzes student skills and provides career insights. Helps users understand strengths and suggests suitable career paths.",
      features: [
        "Skill-gap analysis",
        "Data-driven career mapping",
        "Visual progress tracking"
      ],
      metric: "Interactive data visualization",
      tech: ["Python", "Data Analysis", "Visualization", "Pandas"],
      live: null,
      icon: <LineChart size={26} className="text-blue-600" />,
      tier: "normal"
    },
    {
      id: 8,
      title: "AI Chat Assistant",
      description: "AI-powered chatbot designed for interactive communication and assistance. Capable of answering queries, guiding users, and task automation.",
      features: [
        "Conversational AI interface",
        "Context-aware responses",
        "Basic task automation"
      ],
      metric: "Seamless user interaction",
      tech: ["Python", "NLP", "Chatbot", "AI"],
      live: null,
      icon: <MessageSquare size={26} className="text-blue-600" />,
      tier: "normal"
    }
  ];`;

content = content.substring(0, projStart) + newProjectsData + content.substring(projEnd);

// Replace Projects Section HTML
const sectionRegex = /<section id="projects"[\s\S]*?<\/section>/;

const newSection = `<section id="projects" className="py-[60px] md:py-[90px] bg-[#F9FAFB]">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Portfolio</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Projects</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">A showcase of my recent work in web development, AI, and data analysis.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={\`group relative rounded-2xl p-7 flex flex-col transition-all duration-300 ease-out z-10 \${
                  project.tier === 'featured'
                    ? 'bg-gradient-to-b from-white to-blue-50/30 border-2 border-blue-400 shadow-[0_8px_30px_rgb(59,130,246,0.15)] hover:shadow-[0_12px_40px_rgb(59,130,246,0.25)] hover:-translate-y-1.5' 
                    : project.tier === 'strong'
                    ? 'bg-white border-2 border-slate-200 shadow-md hover:shadow-xl hover:border-blue-300 hover:-translate-y-1'
                    : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 hover:-translate-y-1'
                }\`}
              >
                {/* Featured Badge */}
                {project.tier === 'featured' && (
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.3)]">
                    Featured
                  </div>
                )}

                {/* Header: Icon & Title */}
                <div className="flex items-center gap-4 mb-5 shrink-0">
                  <div className={\`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 \${
                    project.tier === 'featured' ? 'bg-blue-100/80 text-blue-600' : 'bg-slate-50 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600'
                  }\`}>
                    {project.icon}
                  </div>
                  <h3 className="text-[19px] font-black text-slate-900 leading-tight line-clamp-2">{project.title}</h3>
                </div>

                {/* Description */}
                <p className="text-[14px] text-slate-600 mb-5 leading-relaxed font-medium">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mb-5 bg-slate-50/50 rounded-xl p-4 border border-slate-100 shrink-0">
                  <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-800 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feat, i) => (
                      <li key={i} className="text-[13px] text-slate-600 flex items-start gap-2.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metric / Highlight */}
                <div className="mb-6 flex items-center gap-2 text-[12px] font-bold text-blue-700 bg-blue-50/50 px-3 py-2 rounded-lg border border-blue-100/50">
                  <Sparkles size={14} className="shrink-0" />
                  <span>{project.metric}</span>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-white px-2.5 py-1 rounded-md border border-slate-200 group-hover:border-blue-200 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Button Area */}
                <div className="pt-5 border-t border-slate-100/80">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-11 rounded-xl text-xs font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:-translate-y-0.5"
                    >
                      Live Demo <ExternalLink size={14} strokeWidth={2.5} />
                    </a>
                  ) : (
                    <button
                      onClick={() => showToast('Demo link will be added soon.')}
                      className="w-full h-11 rounded-xl text-xs font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-blue-600/10 text-blue-700 border border-blue-600/20 hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-sm hover:shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:-translate-y-0.5"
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
console.log("Projects section fully overhauled!");
