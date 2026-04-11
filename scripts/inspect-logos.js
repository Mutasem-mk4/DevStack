const fs = require('fs');
const path = require('path');
const logosDir = 'public/logos';
const files = fs.readdirSync(logosDir);

const problems = ['antigravity', 'gemini', 'gemini-cli', 'google', 'deepmind'];

for (const name of problems) {
  const match = files.find(f => f.startsWith(name));
  if (match) {
    const filePath = path.join(logosDir, match);
    const b = fs.readFileSync(filePath);
    const isPng = b[0]===0x89 && b[1]===0x50;
    const isIco = b[0]===0x00 && b[1]===0x00;
    const isSvg = b.toString('utf8', 0, 10).includes('<svg');
    const isJpg = b[0]===0xff && b[1]===0xd8;
    const type = isPng ? 'PNG' : isIco ? 'ICO' : isSvg ? 'SVG' : isJpg ? 'JPG' : 'UNKNOWN';

    console.log(`${name.padEnd(20)} → ${match} (${type}, ${b.length} bytes)`);

    if (!isPng && !isIco && !isSvg && !isJpg) {
      console.log(`  HTML content: ${b.toString('utf8').substring(0, 200)}`);
    }
    if (isSvg) {
      console.log(`  SVG preview: ${b.toString('utf8').substring(0, 150)}...`);
    }
  } else {
    console.log(`${name.padEnd(20)} → NOT FOUND`);
  }
}
