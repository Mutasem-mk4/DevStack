const postgres = require('postgres');
const fs = require('fs');
const path = require('path');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

// Real tool URLs for fetching actual logos
const toolUrls = {
  'Supabase': 'https://supabase.com',
  'GitHub Copilot X': 'https://github.com',
  'Cursor': 'https://cursor.com',
  'Bun': 'https://bun.sh',
  'Claude Code (Anthropic)': 'https://anthropic.com',
  'Windsurf (Codeium)': 'https://codeium.com',
  'n8n': 'https://n8n.io',
  'Continue.dev': 'https://continue.dev',
  'Gemini Code Assist (Google)': 'https://cloud.google.com',
  'Antigravity': 'https://antigravity.dev',
  'Gemini CLI': 'https://ai.google.dev',
  'Expo Router': 'https://expo.dev',
  'Vercel v0': 'https://vercel.com',
  'Raycast': 'https://raycast.com',
  'Hono': 'https://hono.dev',
  'Drizzle ORM': 'https://orm.drizzle.team',
  'Warp': 'https://warp.dev',
  'Linear': 'https://linear.app',
  'Clerk': 'https://clerk.com',
  'Figma AI': 'https://figma.com',
  'GPT-5.4 (OpenAI)': 'https://openai.com',
  'Claude Opus 4.6 (Anthropic)': 'https://anthropic.com',
  'Gemini 3.1 (Google DeepMind)': 'https://deepmind.google',
  'Claude 4.5 Sonnet (Anthropic)': 'https://anthropic.com',
};

async function downloadLogo(imageUrl, filename) {
  try {
    const response = await fetch(imageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    if (!response.ok) return false;

    const buffer = Buffer.from(await response.arrayBuffer());

    // Validate it's an image
    const isPng = buffer[0] === 0x89 && buffer[1] === 0x50;
    const isGif = buffer[0] === 0x47 && buffer[1] === 0x49;
    const isJpg = buffer[0] === 0xff && buffer[1] === 0xd8;
    const isIco = buffer[0] === 0x00 && buffer[1] === 0x00;
    const isSvg = buffer.toString('utf8', 0, 5).includes('<svg');

    if (!isPng && !isGif && !isJpg && !isIco && !isSvg) return false;
    if (buffer.length < 500) return false;

    const filePath = path.join(logosDir, filename);
    fs.writeFileSync(filePath, buffer);
    return true;
  } catch {
    return false;
  }
}

async function fetchLogos() {
  try {
    for (const [name, siteUrl] of Object.entries(toolUrls)) {
      const domain = siteUrl.replace('https://', '').replace('http://', '');
      const cleanName = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 40);
      let logoPath = null;

      // 1. Try Clearbit (best quality brand logos)
      const clearbitOk = await downloadLogo(
        `https://logo.clearbit.com/${domain}?size=128`,
        `${cleanName}.png`
      );
      if (clearbitOk) {
        logoPath = `/logos/${cleanName}.png`;
        console.log(`  ✅ ${name.padEnd(30)} → Clearbit (${domain})`);
      }

      // 2. Try Google Favicon
      if (!logoPath) {
        const googleOk = await downloadLogo(
          `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
          `${cleanName}-google.png`
        );
        if (googleOk) {
          logoPath = `/logos/${cleanName}-google.png`;
          console.log(`  ✅ ${name.padEnd(30)} → Google (${domain})`);
        }
      }

      // 3. Try DuckDuckGo
      if (!logoPath) {
        const ddgOk = await downloadLogo(
          `https://icons.duckduckgo.com/ip3/${domain}.ico`,
          `${cleanName}-ddg.ico`
        );
        if (ddgOk) {
          logoPath = `/logos/${cleanName}-ddg.ico`;
          console.log(`  ✅ ${name.padEnd(30)} → DDG (${domain})`);
        }
      }

      // Update DB
      if (logoPath) {
        const existing = await sql`SELECT id FROM tools WHERE LOWER(name) = LOWER(${name})`;
        if (existing.length > 0) {
          await sql`UPDATE tools SET logo = ${logoPath} WHERE id = ${existing[0].id}`;
        }
      } else {
        console.log(`  ❌ ${name.padEnd(30)} → No logo found`);
      }
    }

    // Verify all
    const result = await sql`SELECT name, logo FROM tools WHERE status = 'approved' ORDER BY github_stars DESC`;
    console.log(`\n✅ All tools: ${result.length}`);
    const withLogo = result.filter(t => t.logo);
    const without = result.filter(t => !t.logo);
    console.log(`   With logos: ${withLogo.length}`);
    console.log(`   Without: ${without.length}`);
    if (without.length > 0) {
      without.forEach(t => console.log(`     ❌ ${t.name}`));
    }

    await sql.end();
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

fetchLogos();
