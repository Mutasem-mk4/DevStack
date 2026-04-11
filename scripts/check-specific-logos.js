const fs = require('fs');
const path = require('path');

async function check(url) {
  try {
    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const b = Buffer.from(await r.arrayBuffer());
    const isImg = (b[0]===0x89&&b[1]===0x50)||(b[0]===0x47&&b[1]===0x49)||(b[0]===0xff&&b[1]===0xd8)||(b[0]===0x00&&b[1]===0x00)||b.toString('utf8',0,5).includes('<svg');
    return { ok: r.ok, status: r.status, size: b.length, isImg, buffer: b };
  } catch(e) {
    return { ok: false, status: 0, size: 0, isImg: false, error: e.message };
  }
}

(async () => {
  const checks = [
    ['Antigravity', [
      'https://antigravity.dev/logo.svg',
      'https://antigravity.dev/logo.png',
      'https://antigravity.dev/favicon.svg',
      'https://antigravity.dev/apple-touch-icon.png',
      'https://antigravity.dev/android-chrome-512x512.png',
    ]],
    ['Gemini', [
      'https://gemini.google.com/favicon.ico',
      'https://gemini.google.com/apple-touch-icon.png',
    ]],
    ['Gemini CLI', [
      'https://ai.google.dev/favicon.ico',
      'https://ai.google.dev/apple-touch-icon.png',
    ]],
  ];

  for (const [name, urls] of checks) {
    console.log(`\n=== ${name} ===`);
    for (const url of urls) {
      const result = await check(url);
      console.log(`  ${result.isImg?'✅':'❌'} ${url}`);
      console.log(`     status=${result.status} size=${result.size}b`);

      if (result.isImg && result.size > 400) {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const isSvg = result.buffer.toString('utf8', 0, 5).includes('<svg');
        const ext = isSvg ? 'svg' : 'png';
        const p = path.join('public', 'logos', `${slug}.${ext}`);
        fs.writeFileSync(p, result.buffer);
        console.log(`     → SAVED: ${p}`);

        // Update DB
        const postgres = require('postgres');
        const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');
        await sql`UPDATE tools SET logo = `/logos/${slug}.${ext}` WHERE LOWER(name) LIKE LOWER(${`%${name.split(' ')[0]}%`})`;
        await sql.end();
      }
    }
  }
})();
