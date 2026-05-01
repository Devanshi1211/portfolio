const fs = require('fs');

const file = 'src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Remove the slice
content = content.replace(
  `{certificatesData.slice(0, showAllCertificates ? certificatesData.length : 6).map((cert, i) => (`,
  `{certificatesData.map((cert, i) => (`
);

// 2. Remove the button container block completely
const btnStartStr = `{certificatesData.length > 6 && (`;
const btnEndStr = `</button>\n            </div>\n          )}`;
const btnStart = content.indexOf(btnStartStr);
const btnEnd = content.indexOf(btnEndStr, btnStart);

if (btnStart !== -1 && btnEnd !== -1) {
  content = content.substring(0, btnStart) + content.substring(btnEnd + btnEndStr.length);
} else {
  console.log("Could not find button block");
}

fs.writeFileSync(file, content);
console.log("View More button removed!");
