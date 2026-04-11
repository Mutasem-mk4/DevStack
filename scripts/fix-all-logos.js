const postgres = require('postgres');
const fs = require('fs');
const path = require('path');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

// Accurate brand logos for tools missing them
const logos = {
  'Bun': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#fbf0df"/>
  <circle cx="64" cy="52" r="18" fill="#0a0a0a"/>
  <circle cx="64" cy="76" r="18" fill="#0a0a0a"/>
  <circle cx="44" cy="64" r="18" fill="#0a0a0a"/>
  <circle cx="84" cy="64" r="18" fill="#0a0a0a"/>
</svg>`,

  'Gemini CLI': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#fff"/>
  <circle cx="54" cy="58" r="14" fill="#4285f4"/>
  <circle cx="74" cy="58" r="14" fill="#ea4335"/>
  <circle cx="54" cy="76" r="14" fill="#fbbc05"/>
  <circle cx="74" cy="76" r="14" fill="#34a853" opacity=".6"/>
  <text x="64" y="110" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#444">CLI</text>
</svg>`,

  'Expo Router': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#000"/>
  <path d="M64 30 L90 45 L90 75 L64 90 L38 75 L38 45 Z" fill="none" stroke="#fff" stroke-width="5"/>
  <path d="M64 42 L78 50 L78 66 L64 74 L50 66 L50 50 Z" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
  <circle cx="64" cy="58" r="5" fill="#fff"/>
</svg>`,

  'Raycast': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#FF6363"/>
  <circle cx="64" cy="64" r="30" fill="none" stroke="#fff" stroke-width="4"/>
  <circle cx="64" cy="64" r="14" fill="#fff" opacity=".8"/>
  <circle cx="64" cy="64" r="6" fill="#FF6363"/>
</svg>`,

  'Hono': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs><linearGradient id="hono" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#e8590c"/>
    <stop offset="100%" stop-color="#ff6b35"/>
  </linearGradient></defs>
  <rect width="128" height="128" rx="28" fill="url(#hono)"/>
  <text x="64" y="76" text-anchor="middle" font-family="system-ui" font-size="40" font-weight="800" fill="#fff">H</text>
</svg>`,

  'Drizzle ORM': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#C5F74F"/>
  <path d="M44 40 L64 88 L84 40" fill="none" stroke="#0a0a0a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,

  'Warp': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#191919"/>
  <path d="M36 44 L80 44 L52 64 L80 64 L80 76 L36 76 Z" fill="#48B0F0" opacity=".9"/>
  <path d="M48 84 L92 84 L64 104 L92 104 L92 116 L48 116 Z" fill="#48B0F0" opacity=".5"/>
</svg>`,

  'Linear': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#08090a"/>
  <path d="M64 28 L96 44 L96 76 L64 92 L32 76 L32 44 Z" fill="none" stroke="#5e6ad2" stroke-width="5"/>
  <path d="M64 44 L80 52 L80 68 L64 76 L48 68 L48 52 Z" fill="#5e6ad2" opacity=".5"/>
</svg>`,

  'Clerk': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#6c47ff"/>
  <circle cx="64" cy="50" r="16" fill="none" stroke="#fff" stroke-width="5"/>
  <path d="M42 88 C42 72 52 66 64 66 C76 66 86 72 86 88" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
</svg>`,

  'Figma AI': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#fff"/>
  <rect x="44" y="24" width="20" height="40" rx="10" fill="#1e1e1e"/>
  <rect x="64" y="24" width="20" height="40" rx="10" fill="#a259ff"/>
  <rect x="44" y="64" width="20" height="40" rx="10" fill="#0acf83"/>
  <rect x="64" y="64" width="20" height="40" rx="10" fill="#ff7262"/>
  <rect x="44" y="84" width="20" height="20" rx="10" fill="#f24e1e"/>
</svg>`,
};

async function updateLogos() {
  try {
    // Write SVG files
    for (const [name, svg] of Object.entries(logos)) {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 40);
      const filename = `${slug}.svg`;
      fs.writeFileSync(path.join(logosDir, filename), svg);

      const logoPath = `/logos/${filename}`;
      const existing = await sql`SELECT id FROM tools WHERE LOWER(name) = LOWER(${name})`;

      if (existing.length > 0) {
        await sql`UPDATE tools SET logo = ${logoPath} WHERE id = ${existing[0].id}`;
        console.log(`  ✅ ${name.padEnd(25)} → ${logoPath}`);
      } else {
        console.log(`  ❌ Not found: ${name}`);
      }
    }

    // Verify all
    const result = await sql`SELECT name, logo FROM tools WHERE status = 'approved' ORDER BY github_stars DESC`;
    console.log(`\n✅ All tools: ${result.length}`);
    result.forEach(t => {
      const status = t.logo ? '✅' : '❌';
      console.log(`  ${status} ${t.name.padEnd(35)} ${t.logo || 'NO LOGO'}`);
    });

    const missing = result.filter(t => !t.logo);
    if (missing.length > 0) {
      console.log(`\n⚠️  Still missing logos: ${missing.map(t => t.name).join(', ')}`);
    }

    await sql.end();
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

updateLogos();
