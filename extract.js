const fs = require('fs');
const html = fs.readFileSync('../karigor-interior copy.html', 'utf-8');

const cssMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (cssMatch) {
  fs.writeFileSync('src/app/globals.css', cssMatch[1].trim());
  console.log("Extracted CSS");
} else {
  console.log("No CSS found");
}
