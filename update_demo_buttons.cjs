const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

const targetStr = `                        <button\n                          onClick={() => showToast('Demo link will be added soon.')}\n                          className="flex-1 py-4 px-6 rounded-xl text-[11px] font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700"\n                        >\n                          Demo Coming Soon\n                        </button>`;

const replacementStr = `                        <button\n                          onClick={() => showToast('Demo link will be added soon.')}\n                          className="flex-1 py-4 px-6 rounded-xl text-[11px] font-black uppercase tracking-widest text-center transition-all duration-300 flex items-center justify-center gap-2 bg-primary-blue text-white hover:bg-blue-600 shadow-md hover:shadow-blue-200"\n                        >\n                          Live Demo <ExternalLink size={14} />\n                        </button>`;

content = content.replace(targetStr, replacementStr);

fs.writeFileSync(file, content);
console.log('Successfully updated demo buttons to blue format.');
