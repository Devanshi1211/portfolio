import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, Database, Cpu, Award, Mail, Phone,
  ExternalLink, Check, CheckCircle, Calendar, ChevronRight, Menu, X, 
  FileText, Briefcase, Send, BarChart, User, Github, Linkedin, Twitter,
  Sparkles, Brain, Search, Lightbulb, Rocket, Target, Star, TrendingUp, Settings, Globe, Trophy, Zap, Film, Flame,
  Layout, Bot, Activity, MailWarning, MessageSquare, BookOpen, LineChart
} from 'lucide-react';

// Typewriter Component
const Typewriter = ({ texts, delay = 150, pause = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = texts[currentTextIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(text.substring(0, currentText.length + 1));
        if (currentText === text) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setCurrentText(text.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? delay / 2 : delay);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, texts, delay, pause]);

  return (
    <span className="text-primary-blue border-r-4 border-primary-blue animate-pulse ml-2">
      {currentText}
    </span>
  );
};

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [resumeTab, setResumeTab] = useState('education');
  const [portfolioTab, setPortfolioTab] = useState('all');
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [achievementTab, setAchievementTab] = useState('all');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'education', 'skills', 'experience', 'projects', 'certificates', 'badges', 'achievements', 'hackathons', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -200 && rect.top <= 400;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'Education', href: 'education' },
    { name: 'Skills', href: 'skills' },
    { name: 'Experience', href: 'experience' },
    { name: 'Projects', href: 'projects' },
    { name: 'Certificates', href: 'certificates' },
    { name: 'Badges', href: 'badges' },
    { name: 'Achievements', href: 'achievements' },
    { name: 'Hackathons', href: 'hackathons' },
    { name: 'Contact', href: 'contact' },
  ];

  const personalInfo = {
    name: "DEVANSHI JITENDRABHAI CHAUHAN",
    shortName: "Devanshi Chauhan",
    role: "Aspiring Data Scientist & AI Engineer",
    intro: "B.Tech IT student at Sigma University with a CGPA of 9.64, specializing in Data Science, Machine Learning, and AI. Focused on building real-world, scalable solutions through projects, internships, hackathons, and research.",
    email: "devanshiis20051211@gmail.com",
    linkedin: "https://www.linkedin.com/in/devanshi1211/",
    github: "https://github.com/Devanshi1211",
    college: "Sigma University",
    location: "Vadodara, Gujarat",
    roles: ["Data Scientist", "AI Engineer", "Machine Learning Enthusiast", "Data Analyst"]
  };

  const whatIDo = [
    { title: "Data Analysis", desc: "Extracting insights from complex datasets using Pandas, NumPy, and SQL.", icon: <BarChart size={32} /> },
    { title: "Machine Learning", desc: "Building predictive models with Scikit-learn, Random Forest, and SVM.", icon: <Brain size={32} /> },
    { title: "AI & NLP", desc: "Developing intelligent systems using NLP techniques and TF-IDF vectorization.", icon: <Sparkles size={32} /> },
    { title: "Computer Vision", desc: "Image processing and shape detection using OpenCV and deep learning.", icon: <Search size={32} /> },
    { title: "Problem Solving", desc: "Solving complex DSA problems with optimized time and space complexity.", icon: <Target size={32} /> },
    { title: "Web / App Projects", desc: "Creating functional dashboards and AI tools using React and Streamlit.", icon: <Code size={32} /> }
  ];

  const projects = [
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
  ];

  const techTagIcons = {
    React: <Code size={14} />,
    AI: <Sparkles size={14} />,
    Dashboard: <BarChart size={14} />,
    'Data Analysis': <Database size={14} />,
    'Volunteer Matching': <User size={14} />,
    'Web App': <Globe size={14} />,
    Automation: <Zap size={14} />,
    Python: <Cpu size={14} />,
    Pandas: <Database size={14} />,
    'Machine Learning': <Brain size={14} />,
    HTML: <Code size={14} />,
    CSS: <Sparkles size={14} />,
    JavaScript: <Globe size={14} />,
    NLP: <Search size={14} />,
    'Scikit-learn': <Target size={14} />,
    Streamlit: <Rocket size={14} />,
    Visualization: <TrendingUp size={14} />,
    Chatbot: <Mail size={14} />
  };

  const filteredProjects = useMemo(() => {
    if (portfolioTab === 'all') return projects;
    return projects.filter(p => p.cat === portfolioTab);
  }, [portfolioTab]);

  const education = [
    { title: "B.Tech in Information Technology", inst: "Sigma University", period: "2023 - 2027", result: "CGPA: 9.64 / 10" },
    { title: "Class 12 (PCM)", inst: "HSC Board", period: "2022 - 2023", result: "Percentage: 89%" },
    { title: "Class 10", inst: "SSC Board", period: "2020 - 2021", result: "Percentage: 97.91%" }
  ];

  const experience = [
    { title: "Data Extraction & Analytics Intern", inst: "Tech Mahindra", period: "July 2025 - Oct 2025", desc: "Worked on PDF text extraction, OpenCV shape detection, and ML classification using Logistic Regression and Random Forest." }
  ];

  const mainTechnicalSkills = [
    { name: "Python", val: 95 },
    { name: "SQL", val: 85 },
    { name: "Pandas", val: 90 },
    { name: "Scikit-learn", val: 85 },
    { name: "Power BI", val: 80 }
  ];

  const technicalSkillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "SQL"]
    },
    {
      title: "Data Analysis",
      skills: ["Data Cleaning", "Exploratory Data Analysis (EDA)", "Data Transformation"]
    },
    {
      title: "Libraries",
      skills: ["Pandas", "NumPy"]
    },
    {
      title: "Data Visualization",
      skills: ["Power BI", "Matplotlib", "Excel"]
    },
    {
      title: "Machine Learning",
      skills: ["Supervised Learning", "Regression & Classification", "Feature Engineering", "Model Evaluation", "Scikit-learn"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Jupyter Notebook", "Git", "GitHub", "Streamlit / React"]
    }
  ];

  const professionalSkills = [
    { name: "Problem Solving", val: 90 },
    { name: "Communication", val: 85 },
    { name: "Teamwork", val: 95 },
    { name: "Research", val: 80 },
    { name: "Project Management", val: 85 }
  ];

  const profiles = [
    { name: "GitHub", val: "Code repositories & projects", logo: "/github_logo.svg", link: "https://github.com/Devanshi1211", accent: "group-hover:border-slate-900 group-hover:shadow-[0_8px_20px_rgba(15,23,42,0.15)]", textAccent: "group-hover:text-slate-900" },
    { name: "LinkedIn", val: "Professional network", logo: "/linkedin_logo.svg", link: "https://www.linkedin.com/in/devanshi1211/", accent: "group-hover:border-blue-600 group-hover:shadow-[0_8px_20px_rgba(37,99,235,0.15)]", textAccent: "group-hover:text-blue-600" },
    { name: "LeetCode", val: "DSA & problem solving", logo: "/leetcode.webp", link: "https://leetcode.com/u/o4Bsx3WOjv/", accent: "group-hover:border-orange-500 group-hover:shadow-[0_8px_20px_rgba(249,115,22,0.15)]", textAccent: "group-hover:text-orange-500" },
    { name: "CodeChef", val: "Competitive programming", logo: "/chef.webp", link: "https://www.codechef.com/users/devanshiis2005", accent: "group-hover:border-amber-700 group-hover:shadow-[0_8px_20px_rgba(180,83,9,0.15)]", textAccent: "group-hover:text-amber-700" },
    { name: "Coding Ninjas", val: "Learning & coding practice", logo: "/coding_ninja.jpeg", link: "https://www.naukri.com/code360/profile/15d930a2-a8d9-4253-87aa-39036c236bed", accent: "group-hover:border-orange-600 group-hover:shadow-[0_8px_20px_rgba(234,88,12,0.15)]", textAccent: "group-hover:text-orange-600" },
    { name: "GeeksforGeeks", val: "DSA & articles", logo: "/gfg.jpeg", link: "https://www.geeksforgeeks.org/profile/dc391eh1p", accent: "group-hover:border-green-600 group-hover:shadow-[0_8px_20px_rgba(22,163,74,0.15)]", textAccent: "group-hover:text-green-600" },
    { name: "Codolio", val: "Coding profile analytics", logo: "/codolia.avif", link: "https://codolio.com/profile/devu1211", accent: "group-hover:border-blue-500 group-hover:shadow-[0_8px_20px_rgba(59,130,246,0.15)]", textAccent: "group-hover:text-blue-500" }
  ];

      const certificatesData = [
    { id: 1, title: "Data Science Bootcamp", platform: "GeeksforGeeks", link: "https://www.geeksforgeeks.org/certificate/8b5637652d0850673c09585b56f260c1", logo: "/gfg.jpeg", tags: ["Data Science", "Machine Learning"] },
    { id: 2, title: "SAP Code Unnati Foundation", platform: "SAP + Edunet Foundation", link: "/certificates/codeunnati_1.pdf", logo: "/sap.webp", tags: ["Python", "AI", "SAP"] },
    { id: 3, title: "SAP Code Unnati Advanced", platform: "SAP + Edunet Foundation", link: "https://codeunnati.edunetfoundation.com/view-certificate-2025-26?42199", logo: "/sap.webp", tags: ["Advanced AI", "Deep Learning"] },
    { id: 4, title: "Introduction to Artificial Intelligence", platform: "IBM SkillsBuild", link: "/certificates/skillsbuild_ai.pdf", logo: "/ibm.jpeg", tags: ["AI", "Concepts"] },
    { id: 5, title: "Enterprise Design Thinking Practitioner", platform: "IBM SkillsBuild", link: "/certificates/skillsbuild.pdf", logo: "/ibm.jpeg", tags: ["Design Thinking", "Problem Solving"] },
    { id: 6, title: "Machine Learning Training", platform: "Acmegrade", link: "/certificates/machine_learning.pdf", logo: "/acme.jpeg", tags: ["Machine Learning", "Algorithms"] },
    { id: 7, title: "Data Structures & Algorithms", platform: "Coding Ninjas", link: "/certificates/dsa.pdf", logo: "/coding_ninja.jpeg", tags: ["DSA", "Problem Solving"] },
    { id: 8, title: "Python Course for Beginners", platform: "Scaler", link: "/certificates/scaler_python.jpeg", logo: "/scaler.jpeg", tags: ["Python", "Basics"] },
    { id: 9, title: "Learn Python Programming", platform: "CodeChef", link: "/certificates/learn_python.pdf", logo: "/chef.webp", tags: ["Python", "Programming"] },
    { id: 10, title: "OOPs in Python", platform: "Coding Ninjas", link: "/certificates/oops.pdf", logo: "/coding_ninja.jpeg", tags: ["OOPs", "Python"] },
    { id: 11, title: "Introduction to C", platform: "SoloLearn", link: "/certificates/diploma.pdf", logo: "/solo.jpeg", tags: ["C", "Programming"] },
    { id: 12, title: "Responsive Web Design", platform: "freeCodeCamp", link: "https://freecodecamp.org/certification/DEVANSHI_1211/responsive-web-design", logo: "/fcc.webp", tags: ["HTML", "CSS"] },
    { id: 13, title: "Placement Preparation Programme", platform: "Abhyuday IIT Bombay", link: "/certificates/iit_placement.jpeg", logo: "/iit.webp", tags: ["Placement", "Soft Skills"] },
    { id: 14, title: "Securing Our Business", platform: "Tech Mahindra", link: "/certificates/tech_mahindra.pdf", logo: "/tech_mahindra.webp", tags: ["Security", "Internship"] },
    { id: 15, title: "500 Difficulty Rating", platform: "CodeChef", link: "/certificates/500_rating.pdf", logo: "/chef.webp", tags: ["Competitive", "DSA"] },
    { id: 16, title: "Internship Completion Certificate", platform: "Tech Mahindra", link: "/certificates/tech_mahindra.pdf", logo: "/tech_mahindra.webp", tags: ["Internship", "Data Analytics"] }
  ];

  const codingBadges = [
    { title: "Python ★★", platform: "LeetCode", link: "#", color: "orange", icon: <Code />, subtitle: null },
    { title: "Achiever – Strings", platform: "LeetCode", link: "#", color: "purple", icon: <Trophy />, subtitle: null },
    { title: "Achiever – Sorting", platform: "HackerRank", link: "#", color: "purple", icon: <Trophy />, subtitle: null },
    { title: "Achiever – Math", platform: "CodeForces", link: "#", color: "purple", icon: <Trophy />, subtitle: null },
    { title: "Achiever – Linked List", platform: "LeetCode", link: "#", color: "purple", icon: <Trophy />, subtitle: null },
    { title: "Achiever – Hash Table", platform: "LeetCode", link: "#", color: "purple", icon: <Trophy />, subtitle: null },
    { title: "Achiever – Arrays", platform: "LeetCode", link: "#", color: "purple", icon: <Trophy />, subtitle: null },
    { title: "Time Complexity Wizard", platform: "GeekForGeeks", link: "#", color: "cyan", icon: <Zap />, subtitle: null },
    { title: "5 Days Coding Streak", platform: "LeetCode", link: "#", color: "gold", icon: <Flame />, subtitle: null },
    { title: "250 Problems Solved", platform: "LeetCode", link: "#", color: "gold", icon: <CheckCircle />, subtitle: null },
    { title: "Introduction to Pandas", platform: "DataCamp", link: "#", color: "dark", icon: <Database />, subtitle: null },
    { title: "Top SQL 50", platform: "LeetCode", link: "#", color: "blue", icon: <Database />, subtitle: "02 Mar 2025" }
  ];


  const professionalExperience = [
    {
      id: 1,
      title: "Data Extraction & Analytics Intern",
      organization: "Tech Mahindra",
      duration: "July 2025 – October 2025",
      type: "Internship",
      icon: "💼",
      description: "Worked on real-world data extraction, computer vision, and machine learning systems.",
      contributions: [
        "Automated PDF text extraction using Python",
        "Built OpenCV-based shape detection system",
        "Developed P&ID symbol detection workflow",
        "Applied ML models (Logistic Regression, Random Forest)",
        "Improved data processing efficiency"
      ],
      tags: ["Python", "OpenCV", "Machine Learning", "Data Analytics"],
      color: "blue",
      logo: "/tech_mahindra.webp"
    },
    {
      id: 2,
      title: "Team Leader – SAP Code Unnati Project",
      organization: "SAP Code Unnati / Edunet Foundation",
      duration: "2025",
      type: "Leadership",
      icon: "👑",
      isLead: true,
      description: "Led a team project under SAP Code Unnati program focused on AI/ML-based solutions.",
      contributions: [
        "Managed team coordination and task distribution",
        "Guided implementation of AI/ML concepts",
        "Oversaw project development and completion",
        "Ensured timely delivery of milestones"
      ],
      tags: ["Leadership", "AI/ML", "Team Management"],
      color: "purple",
      logo: "/sap.webp"
    },
    {
      id: 3,
      title: "Team Leader – Google Solution Challenge 2026",
      organization: "Google Developer Program",
      duration: "2026 (Ongoing)",
      type: "Hackathon Leadership",
      icon: "🚀",
      isLead: true,
      description: "Leading development of SevaSync AI – a Smart Resource Allocation System for real-world social impact.",
      contributions: [
        "Designed project architecture and workflow",
        "Leading UI + backend + AI integration",
        "Managing team collaboration and development",
        "Building MVP for hackathon submission"
      ],
      tags: ["Leadership", "AI", "Hackathon", "Product Development"],
      color: "orange",
      logo: "/google.webp"
    }
  ];

  const personalAchievements = [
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
  ];

  const filteredAchievements = useMemo(() => {
    if (achievementTab === 'all') return personalAchievements;
    return personalAchievements.filter(ach => ach.cat.toLowerCase() === achievementTab.toLowerCase());
  }, [achievementTab]);

  const hackathons = [
    { 
      title: "Google Solution Challenge 2026", 
      subtitle: "Built under Google Solution Challenge 2026",
      status: "Ongoing", 
      desc: "Developing SevaSync AI, an AI-powered system for NGO resource allocation. It processes community data, prioritizes needs using AI, and matches volunteers to tasks based on real-time availability.",
      bullets: [
        "Designed end-to-end resource allocation workflow",
        "Implemented AI-based urgency prioritization logic",
        "Developed real-time dashboard for analytics"
      ],
      impact: [
        "Improves efficiency in NGO resource management",
        "Enables faster response to community needs"
      ],
      tags: ["AI", "ML", "Data Analysis", "Dashboard", "Volunteer Matching"],
      glow: true
    },
    { 
      title: "Gandhinagar Craftathon 2026", 
      status: "Finalist", 
      desc: "Selected as a Finalist in a 2-day offline hackathon focused on real-world problem solving. Collaborated in a team to build and prototype impactful solutions under intense time constraints.",
      bullets: [
        "Built real-world solution under time pressure",
        "Worked in team-based competitive environment",
        "Focus on rapid development & innovation"
      ],
      impact: [
        "Built real-world solution in limited time",
        "Strengthened teamwork and rapid problem-solving"
      ],
      tags: ["Hackathon", "Teamwork", "Innovation", "Rapid Prototyping"],
      note: "Participation verified via ID card",
      important: true
    }
  ];

  

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-[90vh] bg-white text-text-primary selection:bg-primary-blue/20 scroll-smooth">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[rgba(255,255,255,0.85)] backdrop-blur-lg border-b border-slate-200 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 lg:px-8 flex items-center relative">
          {/* Logo — left */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 z-10"
            onClick={() => scrollTo('home')}
            style={{ cursor: 'pointer' }}
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <img src="/images/symbol.png" alt="D Symbol" className="w-full h-auto" />
            </div>
          </motion.div>

          {/* Desktop Links — absolutely centered */}
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 gap-5 xl:gap-6 items-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <button 
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className={`relative group text-sm font-medium tracking-wide transition-all duration-300 ${isActive ? 'text-[#2563EB]' : 'text-slate-600 hover:text-[#2563EB]'}`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1.5 left-1/2 h-[2px] bg-[#2563EB] transition-all duration-300 transform -translate-x-1/2 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </button>
              );
            })}
          </div>

          {/* Resume Button — right */}
          <div className="hidden lg:flex ml-auto flex-shrink-0 z-10">
            <motion.a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="px-7 py-2.5 rounded-full text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center"
            >
              Resume
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden ml-auto text-slate-700 hover:text-[#2563EB] transition-colors flex-shrink-0" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 w-full z-40 bg-[rgba(255,255,255,0.95)] backdrop-blur-xl border-b border-slate-200 lg:hidden overflow-hidden shadow-2xl"
          >
            <div className="container mx-auto px-8 py-10 flex flex-col space-y-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button 
                    key={link.name}
                    onClick={() => {
                      scrollTo(link.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-lg font-bold uppercase tracking-widest text-left transition-colors ${isActive ? 'text-primary-blue' : 'text-slate-600 hover:text-primary-blue'}`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <a 
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-4 mt-4 rounded-2xl text-sm font-black uppercase tracking-widest text-white bg-gradient-to-r from-blue-600 to-primary-blue hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center pt-20 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Mobile Image — shown first on mobile */}
          <div className="lg:hidden flex justify-center mb-8">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="relative w-full max-w-xs"
             >
                <div className="absolute inset-0 bg-primary-blue/10 blur-3xl rounded-full"></div>
                <div className="relative p-3 bg-white border-[10px] border-white rounded-[2rem] shadow-2xl overflow-hidden">
                   <img src="/images/my2.png" alt="Devanshi Chauhan" className="w-full h-full object-cover" />
                </div>
             </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="text-xs font-black uppercase tracking-[0.3em] text-text-secondary mb-4">
              WELCOME TO MY WORLD
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-text-primary">
              Hi, I’m <span className="text-primary-blue">Devanshi Chauhan</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold mb-8 text-text-primary h-12">
              <span className="text-slate-700">a </span>
              <Typewriter texts={personalInfo.roles} />
            </h2>
            <p className="text-lg text-text-secondary mb-8 max-w-xl leading-relaxed">
              {personalInfo.intro}
            </p>
            
            <div className="flex items-center gap-3 mb-10 text-sm font-bold text-primary-blue">
               <span>💻 850+ DSA Solved | 📜 20+ Certifications | 🏅 10+ Badges</span>
            </div>



            <div className="grid md:grid-cols-2 gap-12">
               <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-secondary mb-6">Find Me At:</div>
                  <div className="flex gap-4">
                    {[
                      { icon: <Linkedin />, href: personalInfo.linkedin },
                      { icon: <Github />, href: personalInfo.github },
                      { icon: <Mail />, href: `mailto:${personalInfo.email}` }
                    ].map((social, i) => (
                      <motion.a
                        key={i}
                        href={social.href}
                        whileHover={{ y: -5 }}
                        className="w-12 h-12 flex items-center justify-center bg-white border border-border rounded-xl text-text-secondary hover:text-primary-blue hover:shadow-3d transition-all"
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
               </div>
               <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-secondary mb-6">Best Skills On:</div>
                  <div className="flex gap-4">
                    {[
                      <svg key="vscode" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.583 2.166L9.416 10.333L3.583 6.583L2 7.75L7.083 12L2 16.25L3.583 17.416L9.416 13.666L17.583 21.833L22 19.5V4.5L17.583 2.166ZM17.5 17.5L11.5 12L17.5 6.5V17.5Z" fill="#007ACC"/>
                      </svg>,
                      <svg key="python" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.91 1C6.2 1 6.56 3.48 6.56 3.48L6.57 6.01H12.09V6.78H4.39C4.39 6.78 1 7.23 1 12.33C1 17.43 3.93 17.88 3.93 17.88H6.5V14.18C6.5 14.18 6.37 9.87 11.83 9.87C17.29 9.87 17.5 14.18 17.5 14.18V18C17.5 18 17.4 22.13 11.91 22.13C6.42 22.13 4.29 19.14 4.29 19.14L3.41 20.42C3.41 20.42 6.04 23 11.91 23C17.78 23 23 20.42 23 14.18V8.97C23 2.72 17.62 1 11.91 1ZM8.5 4.5C9.05 4.5 9.5 4.95 9.5 5.5C9.5 6.05 9.05 6.5 8.5 6.5C7.95 6.5 7.5 6.05 7.5 5.5C7.5 4.95 7.95 4.5 8.5 4.5ZM14.33 17.5C13.78 17.5 13.33 17.05 13.33 16.5C13.33 15.95 13.78 15.5 14.33 15.5C14.88 15.5 15.33 15.95 15.33 16.5C15.33 17.05 14.88 17.5 14.33 17.5Z" fill="#3776AB"/>
                      </svg>,
                      <Sparkles key="ai" size={24} className="text-primary-blue" />
                    ].map((skill, i) => (
                      <div key={i} className="w-12 h-12 flex items-center justify-center bg-white border border-border rounded-xl shadow-sm hover:shadow-3d hover:translate-y-[-5px] transition-all">
                        {skill}
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Desktop Image */}
          <div className="hidden lg:flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative w-full max-w-md"
            >
              {/* Background Blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-blue/5 blur-3xl rounded-full"></div>
              
              {/* Main Image Container */}
              <div className="relative p-4 bg-white border-[12px] border-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden group">
                <img 
                  src="/images/my2.png" 
                  alt="Devanshi Chauhan" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About / What I Do Section */}\n      {/* About / What I Do Section */}
      <div id="about" className="py-[45px] md:py-[70px] bg-light-bg">
        <div className="max-w-[1180px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-20"
          >
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-4">Features</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary">What I Do</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatIDo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-white rounded-[2rem] border border-border hover:bg-gradient-to-br hover:from-white hover:to-primary-blue/[0.03] hover:shadow-3d hover:translate-y-[-8px] transition-all duration-300"
              >
                <div className="text-primary-blue mb-8 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-2xl font-black mb-4 text-text-primary">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
                <div className="mt-8 text-primary-blue opacity-0 group-hover:opacity-100 transition-opacity">
                   <ChevronRight size={24} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
\n
      {/* Education Section */}
      <section id="education" className="py-[45px] md:py-[70px] bg-light-bg">
        <div className="max-w-[1180px] mx-auto px-6">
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
\n
      {/* Skills Section */}
      <section id="skills" className="py-[45px] md:py-[70px] bg-[#f8faff]">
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
      </section>
\n      {/* Experience Section */}
      <section id="experience" className="py-[45px] md:py-[70px]">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="text-center mb-24">
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-4">Professional Journey</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-6">Experience</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">Professional Experience & Leadership Roles</p>
          </div>

          {/* Experience Timeline */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {professionalExperience.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8, shadow: "0px 30px 60px rgba(0,0,0,0.12)" }}
                  className={`group relative bg-white rounded-2xl border-2 overflow-hidden shadow-sm hover:shadow-3d transition-all duration-300 p-8 ${
                    exp.color === 'blue' ? 'border-blue-100 hover:border-blue-200' :
                    exp.color === 'purple' ? 'border-purple-100 hover:border-purple-200' :
                    'border-orange-100 hover:border-orange-200'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-8 top-8 w-4 h-4 rounded-full border-4 ${
                    exp.color === 'blue' ? 'bg-blue-500 border-blue-100' :
                    exp.color === 'purple' ? 'bg-purple-500 border-purple-100' :
                    'bg-orange-500 border-orange-100'
                  }`}></div>

                  <div className="flex gap-6">
                    {/* Icon */}
                    <div className={`text-4xl min-w-fit`}>{exp.icon}</div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-2xl font-black text-text-primary mb-2 group-hover:text-primary-blue transition-colors">{exp.title}</h3>
                          <p className="text-sm font-semibold text-primary-blue">{exp.organization}</p>
                        </div>
                        {exp.isLead && (
                          <div className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap ${
                            exp.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            Team Lead
                          </div>
                        )}
                      </div>

                      <p className="text-xs font-semibold text-text-secondary mb-4 flex items-center gap-2">
                        <Calendar size={14} />
                        {exp.duration}
                      </p>

                      <p className="text-sm text-text-secondary mb-6 leading-relaxed">{exp.description}</p>

                      {/* Key Contributions */}
                      <div className="mb-6">
                        <p className="text-xs font-black uppercase tracking-widest text-text-secondary mb-3">Key Contributions</p>
                        <ul className="space-y-2">
                          {exp.contributions.map((contrib, i) => (
                            <li key={i} className="text-sm text-text-secondary flex gap-2 items-start">
                              <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                exp.color === 'blue' ? 'bg-blue-500' :
                                exp.color === 'purple' ? 'bg-purple-500' :
                                'bg-orange-500'
                              }`}></span>
                              <span>{contrib}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag, i) => (
                          <span key={i} className={`text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap ${
                            exp.color === 'blue' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            exp.color === 'purple' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                            'bg-orange-50 text-orange-700 border border-orange-200'
                          }`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Gradient */}
                  <div className={`absolute inset-0 -z-10 opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none ${
                    exp.color === 'blue' ? 'bg-gradient-to-br from-blue-500' :
                    exp.color === 'purple' ? 'bg-gradient-to-br from-purple-500' :
                    'bg-gradient-to-br from-orange-500'
                  }`}></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
\n      {/* Projects Section */}
      <section id="projects" className="py-[60px] md:py-[90px] bg-[#F9FAFB]">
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
                className={`group relative rounded-2xl p-7 flex flex-col transition-all duration-300 ease-out z-10 ${
                  project.tier === 'featured'
                    ? 'bg-gradient-to-b from-white to-blue-50/30 border-2 border-blue-400 shadow-[0_8px_30px_rgb(59,130,246,0.15)] hover:shadow-[0_12px_40px_rgb(59,130,246,0.25)] hover:-translate-y-1.5' 
                    : project.tier === 'strong'
                    ? 'bg-white border-2 border-slate-200 shadow-md hover:shadow-xl hover:border-blue-300 hover:-translate-y-1'
                    : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 hover:-translate-y-1'
                }`}
              >
                {/* Featured Badge */}
                {project.tier === 'featured' && (
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_4px_12px_rgba(37,99,235,0.3)]">
                    Featured
                  </div>
                )}

                {/* Header: Icon & Title */}
                <div className="flex items-center gap-4 mb-5 shrink-0">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    project.tier === 'featured' ? 'bg-blue-100/80 text-blue-600' : 'bg-slate-50 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600'
                  }`}>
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
                      onClick={() => showToast('Live demo will be available soon')}
                      className="w-full h-11 rounded-xl text-xs font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:-translate-y-0.5"
                    >
                      Live Demo <ExternalLink size={14} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
\n      {/* Certificates Section */}
      <section id="certificates" className="py-[45px] md:py-[70px] bg-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Professional Credentials</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Certificates</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Industry certifications and training programs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificatesData.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white border border-slate-200 rounded-[12px] p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-[260px]"
              >
                {/* Logo Area */}
                <div className="h-[60px] flex items-center justify-center mb-4 shrink-0">
                  <img src={cert.logo} alt={cert.platform} className="h-[50px] w-auto object-contain drop-shadow-sm" />
                </div>
                
                {/* Content Area */}
                <div className="flex-1 text-center flex flex-col overflow-hidden">
                  <h3 className="text-[15px] font-bold text-slate-800 leading-snug mb-1 line-clamp-2">{cert.title}</h3>
                  <p className="text-xs text-slate-500 font-medium mb-3">{cert.platform}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap justify-center gap-1.5 mt-auto mb-4">
                    {cert.tags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button Area */}
                <div className="mt-auto pt-4 border-t border-slate-100 shrink-0">
                  {cert.link ? (
                    <a 
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-[12px] text-[11px] font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                      View Certificate <ExternalLink size={12} />
                    </a>
                  ) : (
                    <button 
                      onClick={() => showToast('Certificate available on request')}
                      className="w-full py-2.5 rounded-[12px] text-[11px] font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center gap-2 bg-slate-50 text-slate-500 hover:bg-slate-100"
                    >
                      View Certificate
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          
        </div>
      </section>
\n      {/* Coding Badges Section */}
      <section id="badges" className="py-[45px] md:py-[70px]">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="text-center mb-24">
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-4">Problem Solving & Learning Achievements</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary">Coding Badges</h2>
          </div>

          {/* Badge Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-16 gap-x-8 justify-items-center">
            {codingBadges.map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.08 }}
                className="badge-item group flex flex-col items-center text-center cursor-default"
              >
                {/* Badge Icon Wrapper with SVG Hexagon */}
                <div className={`relative w-24 h-24 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {/* Hexagon SVG Background */}
                  <svg className="absolute inset-0 w-full h-full drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id={`badge-grad-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={
                          badge.color === 'purple' ? '#a78bfa' :
                          badge.color === 'orange' ? '#fb923c' :
                          badge.color === 'cyan' ? '#22d3ee' :
                          badge.color === 'gold' ? '#facc15' :
                          badge.color === 'blue' ? '#60a5fa' : '#6b7280'
                        } />
                        <stop offset="100%" stopColor={
                          badge.color === 'purple' ? '#7c3aed' :
                          badge.color === 'orange' ? '#ea580c' :
                          badge.color === 'cyan' ? '#0891b2' :
                          badge.color === 'gold' ? '#ca8a04' :
                          badge.color === 'blue' ? '#2563eb' : '#1f2937'
                        } />
                      </linearGradient>
                    </defs>
                    <path 
                      d="M50 2.5 L93.3 25 L93.3 75 L50 97.5 L6.7 75 L6.7 25 Z" 
                      fill={`url(#badge-grad-${i})`}
                    />
                  </svg>
                  
                  {/* Icon */}
                  <div className="relative z-10 text-white">
                    {React.cloneElement(badge.icon, { size: 36, strokeWidth: 2.5 })}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-sm font-black text-text-primary group-hover:text-primary-blue transition-colors mb-1 px-2 leading-tight">
                  {badge.title}
                </h3>

                {/* Platform / Subtitle */}
                <div className="text-[10px] font-bold uppercase tracking-widest text-text-secondary opacity-70">
                  {badge.subtitle ? badge.subtitle : badge.platform}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
\n      {/* Profiles Section */}
      <section id="profiles" className="py-[60px] md:py-[80px] bg-white">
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
                className={`group bg-white rounded-2xl border-2 border-slate-100 p-7 shadow-sm hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center h-full ${profile.accent}`}
              >
                {/* Soft Logo Container */}
                <div className="w-[80px] h-[80px] bg-[#F3F4F6] rounded-2xl flex items-center justify-center mb-5 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-sm p-3">
                  <img src={profile.logo} alt={profile.name} className="h-[45px] w-auto object-contain drop-shadow-sm mix-blend-multiply" />
                </div>
                
                <h3 className={`text-[18px] font-black text-slate-900 mb-1.5 transition-colors ${profile.textAccent}`}>
                  {profile.name}
                </h3>
                <p className="text-[13px] font-medium text-slate-500 mb-6 flex-grow">{profile.val}</p>
                
                <div className="mt-auto w-full pt-4 border-t border-slate-100">
                  <span className={`text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center justify-center gap-1.5 transition-colors ${profile.textAccent}`}>
                    Visit Profile <ExternalLink size={13} strokeWidth={2.5} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-[60px] md:py-[80px] bg-slate-50">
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
                    className={`group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col h-[230px] transition-all duration-300 ease-out hover:-translate-y-1.5 ${hoverColor}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                        {React.cloneElement(ach.icon, { size: 20, strokeWidth: 2 })}
                      </div>
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border transition-colors ${badgeColor}`}>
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
      </section>
\n      {/* Hackathons Section */}
      <section id="hackathons" className="py-[60px] md:py-[100px] bg-white">
        <div className="container mx-auto px-6 max-w-[1100px]">
          <div className="relative pl-12 md:pl-20">
            {/* Timeline Line on Left */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[1.5px] bg-slate-100"></div>
            
            <div className="space-y-12">
              {hackathons.map((hack, idx) => {
                let badgeClass = "text-slate-800 font-black";
                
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
                      className="bg-white rounded-[3rem] border border-slate-100 p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.08)] transition-all duration-500 md:min-h-[620px] flex flex-col"
                    >
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-2">
                        <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">{hack.title}</h3>
                        <span className={`text-[11px] tracking-widest shrink-0 mt-2 ${badgeClass}`}>
                          {hack.status}
                        </span>
                      </div>
                      
                      {hack.subtitle ? (
                        <p className="text-[12px] font-black uppercase tracking-widest text-blue-500 mb-6">{hack.subtitle}</p>
                      ) : (
                        <div className="mb-10"></div>
                      )}

                      <p className="text-[16px] md:text-[18px] font-medium text-slate-500 mb-8 leading-relaxed whitespace-pre-line line-clamp-3 h-[84px]">
                        {hack.desc}
                      </p>

                      <div className="flex-1 space-y-8">
                        {hack.bullets && (
                          <div>
                            <h4 className="text-[13px] font-black uppercase tracking-widest text-slate-900 mb-4">Key Contributions</h4>
                            <div className="space-y-3">
                                {hack.bullets.slice(0, 3).map((b, i) => (
                                  <div key={i} className="text-[15px] font-bold text-slate-600 flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                    <span className="line-clamp-1">{b}</span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}

                        {hack.impact && (
                          <div>
                            <h4 className="text-[13px] font-black uppercase tracking-widest text-slate-900 mb-4">Impact</h4>
                            <div className="space-y-3">
                                {hack.impact.slice(0, 2).map((b, i) => (
                                  <div key={i} className="text-[15px] font-bold text-slate-600 flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0"></div>
                                    <span className="line-clamp-1">{b}</span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap gap-3">
                        {hack.tags.slice(0, 6).map((tag, i) => (
                          <span key={i} className="text-[11px] font-black uppercase tracking-widest text-slate-500 bg-white px-4 py-2 rounded-2xl border border-slate-100">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {hack.note && (
                        <div className="mt-6">
                           <span className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-2xl border border-slate-100">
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
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-[45px] md:py-[70px]">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="text-center mb-24">
            <div className="text-xs font-black uppercase tracking-widest text-primary-blue mb-4">Contact</div>
            <h2 className="text-4xl md:text-5xl font-black text-text-primary">Contact With Me</h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start max-w-6xl mx-auto">
             {/* Info Card */}
             <div className="lg:col-span-2 p-10 bg-white border border-border rounded-[2.5rem] shadow-sm flex flex-col h-full">
                <div className="aspect-square bg-light-bg rounded-[2rem] mb-10 overflow-hidden flex items-center justify-center">
                   <img src="/images/coll.png" alt="Contact" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-3xl font-black mb-4 text-text-primary">{personalInfo.shortName}</h3>
                <p className="text-text-secondary mb-8 leading-relaxed">I am available for freelance work and full-time opportunities. Connect with me via and call in my account.</p>
                
                <div className="space-y-4 mb-10">
                   <div className="flex items-center gap-4 text-sm font-bold text-text-secondary">
                      <Phone size={18} className="text-primary-blue" /> +91 8140660894
                   </div>
                   <div className="flex items-center gap-4 text-sm font-bold text-text-secondary">
                      <Mail size={18} className="text-primary-blue" /> {personalInfo.email}
                   </div>
                </div>

                <div className="mt-auto">
                   <div className="text-[10px] font-black uppercase tracking-widest text-text-secondary mb-6">Find me in</div>
                   <div className="flex gap-4">
                      {[<Linkedin />, <Github />, <Twitter />].map((icon, i) => (
                        <div key={i} className="w-12 h-12 flex items-center justify-center bg-white border border-border rounded-xl text-text-secondary hover:text-primary-blue hover:shadow-3d transition-all cursor-pointer">
                          {icon}
                        </div>
                      ))}
                   </div>
                </div>
             </div>

             {/* Form Card */}
             <div className="lg:col-span-3 p-10 bg-white border border-border rounded-[2.5rem] shadow-sm">
                <form className="space-y-8" onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Your message has been submitted successfully.");
                }}>
                   <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Your Name</label>
                         <input type="text" className="w-full bg-light-bg border border-border rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary-blue outline-none transition-all" required />
                      </div>
                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Phone Number</label>
                         <input type="text" className="w-full bg-light-bg border border-border rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary-blue outline-none transition-all" />
                      </div>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Email</label>
                      <input type="email" className="w-full bg-light-bg border border-border rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary-blue outline-none transition-all" required />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Subject</label>
                      <input type="text" className="w-full bg-light-bg border border-border rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary-blue outline-none transition-all" />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Your Message</label>
                      <textarea rows={6} className="w-full bg-light-bg border border-border rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary-blue outline-none transition-all" required></textarea>
                   </div>
                   <button type="submit" className="w-full py-5 bg-primary-blue text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-3d hover:bg-primary-light transition-all flex items-center justify-center gap-3">
                      Send Message <Send size={18} />
                   </button>
                </form>
             </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-border bg-light-bg">
        <div className="container mx-auto px-6 text-center">
           <div className="flex justify-center mb-6">
              <img src="/images/symbol.png" alt="D Symbol" className="h-12 w-auto" />
           </div>
           <p className="text-text-secondary text-sm mb-10 max-w-sm mx-auto">Aspiring Data Scientist and AI Engineer dedicated to transforming data into actionable insights.</p>
           <div className="flex justify-center flex-wrap gap-8 mb-16">
             {navLinks.map(link => (
               <button key={link.name} onClick={() => scrollTo(link.href)} className="text-xs font-black uppercase tracking-widest text-text-secondary hover:text-primary-blue transition-all">
                 {link.name}
               </button>
             ))}
           </div>
           <div className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary/50">
             © 2026 DEVANSHI JITENDRABHAI CHAUHAN. ALL RIGHTS RESERVED.
           </div>
        </div>
      </footer>

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-10 left-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl z-50 flex items-center gap-3 border border-slate-700 backdrop-blur-md"
          >
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
            <span className="text-sm font-bold tracking-wide">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
