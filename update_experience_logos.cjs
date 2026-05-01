const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Update array with logos
content = content.replace(
  `      color: "blue"`,
  `      color: "blue",\n      logo: "/tech_mahindra.webp"`
);

content = content.replace(
  `      color: "purple"`,
  `      color: "purple",\n      logo: "/sap.webp"`
);

content = content.replace(
  `      color: "orange"`,
  `      color: "orange",\n      logo: "/google.webp"`
);

// 2. Update JSX to render logo
const searchStr = `                        {exp.isLead && (
                          <div className={\`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap \${
                            exp.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }\`}>
                            Team Lead
                          </div>
                        )}`;

const replacementStr = `                        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
                          {exp.isLead && (
                            <div className={\`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap \${
                              exp.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                              'bg-orange-100 text-orange-700'
                            }\`}>
                              Team Lead
                            </div>
                          )}
                          {exp.logo && (
                            <img src={exp.logo} alt={exp.organization} className="h-10 object-contain drop-shadow-sm" />
                          )}
                        </div>`;

content = content.replace(searchStr, replacementStr);

fs.writeFileSync(file, content);
console.log('Successfully updated Experience section with logos.');
