const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Replace State
content = content.replace(
  `const [certTab, setCertTab] = useState('all');`,
  `const [showAllCertificates, setShowAllCertificates] = useState(false);`
);

// 2. Remove filteredCertificates useMemo
const filterStart = `const filteredCertificates = useMemo(() => {`;
const filterEnd = `  }, [certTab]);`;
const filterIdxStart = content.indexOf(filterStart);
const filterIdxEnd = content.indexOf(filterEnd, filterIdxStart);
if (filterIdxStart !== -1 && filterIdxEnd !== -1) {
  content = content.substring(0, filterIdxStart) + content.substring(filterIdxEnd + filterEnd.length);
}

// 3. Replace certificatesData array
const certDataStartStr = `const certificatesData = [`;
const certDataEndStr = `  const codingBadges = [`;
const certDataStart = content.indexOf(certDataStartStr);
const certDataEnd = content.indexOf(certDataEndStr, certDataStart);

const newCertificatesData = `  const certificatesData = [
    { id: 1, title: "Data Science Bootcamp", platform: "GeeksforGeeks", link: "https://www.geeksforgeeks.org/certificate/8b5637652d0850673c09585b56f260c1", logo: "/gfg.jpeg", tags: ["Data Science", "Machine Learning"] },
    { id: 2, title: "SAP Code Unnati Foundation", platform: "SAP + Edunet Foundation", link: "/certificates/codeunnati_1.pdf", logo: "/sap.webp", tags: ["Python", "AI", "SAP"] },
    { id: 3, title: "SAP Code Unnati Advanced", platform: "SAP + Edunet Foundation", link: "https://codeunnati.edunetfoundation.com/view-certificate-2025-26?42199", logo: "/sap.webp", tags: ["Advanced AI", "Deep Learning"] },
    { id: 4, title: "Introduction to Artificial Intelligence", platform: "IBM SkillsBuild", link: "/certificates/skillsbuild_ai.pdf", logo: "/ibm.jpeg", tags: ["AI", "Concepts"] },
    { id: 5, title: "Enterprise Design Thinking Practitioner", platform: "IBM SkillsBuild", link: "/certificates/skillsbuild.pdf", logo: "/ibm.jpeg", tags: ["Design Thinking", "Problem Solving"] },
    { id: 6, title: "Machine Learning Training", platform: "Acmegrade", link: "/certificates/machine_learning.pdf", logo: "/acme.jpeg", tags: ["Machine Learning", "Algorithms"] },
    { id: 7, title: "Data Structures & Algorithms", platform: "Coding Ninjas", link: "/certificates/dsa.pdf", logo: "/coding_ninja.jpeg", tags: ["DSA", "Problem Solving"] },
    { id: 8, title: "Python Course for Beginners", platform: "Scaler", link: null, logo: "/scaler.jpeg", tags: ["Python", "Basics"] },
    { id: 9, title: "Learn Python Programming", platform: "CodeChef", link: "/certificates/learn_python.pdf", logo: "/chef.webp", tags: ["Python", "Programming"] },
    { id: 10, title: "OOPs in Python", platform: "Coding Ninjas", link: "/certificates/oops.pdf", logo: "/coding_ninja.jpeg", tags: ["OOPs", "Python"] },
    { id: 11, title: "Introduction to C", platform: "SoloLearn", link: "/certificates/diploma.pdf", logo: "/solo.jpeg", tags: ["C", "Programming"] },
    { id: 12, title: "Responsive Web Design", platform: "freeCodeCamp", link: "https://freecodecamp.org/certification/DEVANSHI_1211/responsive-web-design", logo: "/fcc.webp", tags: ["HTML", "CSS"] },
    { id: 13, title: "Placement Preparation Programme", platform: "Abhyuday IIT Bombay", link: null, logo: "/iit.webp", tags: ["Placement", "Soft Skills"] },
    { id: 14, title: "Securing Our Business", platform: "Tech Mahindra", link: "/certificates/tech_mahindra.pdf", logo: "/tech_mahindra.webp", tags: ["Security", "Internship"] },
    { id: 15, title: "500 Difficulty Rating", platform: "CodeChef", link: "/certificates/500_rating.pdf", logo: "/chef.webp", tags: ["Competitive", "DSA"] },
    { id: 16, title: "Internship Completion Certificate", platform: "Tech Mahindra", link: "/certificates/tech_mahindra.pdf", logo: "/tech_mahindra.webp", tags: ["Internship", "Data Analytics"] }
  ];\n\n`;

content = content.substring(0, certDataStart) + newCertificatesData + content.substring(certDataEnd);

// 4. Replace section HTML using regex
const sectionRegex = /<section id="certificates"[\s\S]*?<\/section>/;

const newCertRendering = `<section id="certificates" className="py-[45px] md:py-[70px] bg-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-[1280px]">
          <div className="text-center mb-16">
            <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">Professional Credentials</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Certificates</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Industry certifications and training programs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificatesData.slice(0, showAllCertificates ? certificatesData.length : 6).map((cert, i) => (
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

          {certificatesData.length > 6 && (
            <div className="mt-12 flex justify-center">
              <button 
                onClick={() => setShowAllCertificates(!showAllCertificates)}
                className="px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white transition-all shadow-sm flex items-center gap-2"
              >
                {showAllCertificates ? 'Show Less' : 'View More'}
              </button>
            </div>
          )}
        </div>
      </section>`;

content = content.replace(sectionRegex, newCertRendering);

fs.writeFileSync(file, content);
console.log("Certificates section updated!");
