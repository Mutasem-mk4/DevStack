const postgres = require('postgres');
const fs = require('fs');
const path = require('path');
const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');
const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

const tools = {
  'Supabase': 'supabase.com',
  'GitHub Copilot X': 'github.com',
  'Cursor': 'cursor.com',
  'Bun': 'bun.sh',
  'Claude Code (Anthropic)': 'anthropic.com',
  'Windsurf (Codeium)': 'windsurf.com',
  'n8n': 'n8n.io',
  'Continue.dev': 'continue.dev',
  'Gemini Code Assist (Google)': 'google.com',
  'Antigravity': 'antigravity.dev',
  'Gemini CLI': 'ai.google.dev',
  'Expo Router': 'expo.dev',
  'Vercel v0': 'vercel.com',
  'Raycast': 'raycast.com',
  'Hono': 'hono.dev',
  'Drizzle ORM': 'drizzle.team',
  'Warp': 'warp.dev',
  'Linear': 'linear.app',
  'Clerk': 'clerk.com',
  'Figma AI': 'figma.com',
  'GPT-5.4 (OpenAI)': 'openai.com',
  'Claude Opus 4.6 (Anthropic)': 'anthropic.com',
  'Gemini 3.1 (Google DeepMind)': 'deepmind.google',
  'Claude 4.5 Sonnet (Anthropic)': 'anthropic.com',
};

async function dl(url, file) {
  try {
    const r = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36'
      }
    });
    if (!r.ok) return false;
    const b = Buffer.from(await r.arrayBuffer());
    const isPng = b[0]===0x89 && b[1]===0x50;
    const isGif = b[0]===0x47 && b[1]===0x49;
    const isJpg = b[0]===0xff && b[1]===0xd8;
    const isIco = b[0]===0x00 && b[1]===0x00;
    const isSvg = b.toString('utf8', 0, 5).includes('<svg');
    if (!isPng && !isGif && !isJpg && !isIco && !isSvg) return false;
    if (b.length < 300) return false;
    fs.writeFileSync(path.join(logosDir, file), b);
    return true;
  } catch {
    return false;
  }
}

(async () => {
  let success = 0;
  for (const [name, domain] of Object.entries(tools)) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').substring(0,40);
    let saved = false;

    // 1. Clearbit (best brand logos)
    if (!saved) {
      saved = await dl(`https://logo.clearbit.com/${domain}?size=256`, `${slug}.png`);
      if (saved) { console.log(`✅ ${name} → Clearbit (${domain})`); success++; }
    }

    // 2. Google
    if (!saved) {
      saved = await dl(`https://www.google.com/s2/favicons?domain=${domain}&sz=256`, `${slug}.png`);
      if (saved) { console.log(`✅ ${name} → Google (${domain})`); success++; }
    }

    // 3. DDG
    if (!saved) {
      saved = await dl(`https://icons.duckduckgo.com/ip3/${domain}.ico`, `${slug}.ico`);
      if (saved) { console.log(`✅ ${name} → DDG (${domain})`); success++; }
    }

    if (saved) {
      const existing = await sql`SELECT id FROM tools WHERE LOWER(name) = LOWER(${name})`;
      if (existing.length) {
        const logoPath = `/logos/${slug}.png`;
        await sql`UPDATE tools SET logo = ${logoPath} WHERE id = ${existing[0].id}`;
      }
    } else {
      console.log(`❌ ${name}`);
    }
  }

  const all = await sql`SELECT name, logo FROM tools WHERE status='approved' ORDER BY github_stars DESC`;
  console.log(`\n✅ ${success}/24 fetched. All tools: ${all.length}`);
  const missing = all.filter(t => !t.logo);
  console.log(`Missing: ${missing.length}`);
  missing.forEach(t => console.log(`  ❌ ${t.name}`));
  await sql.end();
})();
