const postgres = require('postgres');
const fs = require('fs');
const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');

(async () => {
  const mapping = [
    ['Supabase', '/logos/supabase.png'],
    ['GitHub Copilot X', '/logos/github.png'],
    ['Cursor', '/logos/cursor.png'],
    ['Bun', '/logos/bun.png'],
    ['Claude Code (Anthropic)', '/logos/anthropic.png'],
    ['Claude Opus 4.6 (Anthropic)', '/logos/anthropic.png'],
    ['Claude 4.5 Sonnet (Anthropic)', '/logos/anthropic.png'],
    ['Windsurf (Codeium)', '/logos/windsurf.png'],
    ['n8n', '/logos/n8n.png'],
    ['Continue.dev', '/logos/continue.png'],
    ['Gemini Code Assist (Google)', '/logos/google.png'],
    ['Gemini CLI', '/logos/gemini.png'],
    ['Gemini 3.1 (Google DeepMind)', '/logos/deepmind.png'],
    ['Expo Router', '/logos/expo.png'],
    ['Vercel v0', '/logos/vercel.png'],
    ['Raycast', '/logos/raycast.png'],
    ['Hono', '/logos/hono.png'],
    ['Drizzle ORM', '/logos/drizzle.png'],
    ['Warp', '/logos/warp.png'],
    ['Linear', '/logos/linear.png'],
    ['Clerk', '/logos/clerk.png'],
    ['Figma AI', '/logos/figma.png'],
    ['GPT-5.4 (OpenAI)', '/logos/openai.png'],
    ['Antigravity', '/logos/antigravity.svg'],
  ];

  for (const [name, logo] of mapping) {
    const fileExists = fs.existsSync('public' + logo);
    if (!fileExists) {
      console.log(`⚠️  ${name} → ${logo} (FILE NOT FOUND)`);
    }
    await sql`UPDATE tools SET logo = ${logo} WHERE LOWER(name) = LOWER(${name})`;
  }

  const all = await sql`SELECT name, logo FROM tools WHERE status='approved' ORDER BY github_stars DESC`;
  const missing = all.filter(t => !t.logo);
  console.log(`\n✅ ${all.length - missing.length}/${all.length} tools have logos`);
  all.forEach(t => {
    const exists = t.logo ? (fs.existsSync('public' + t.logo) ? '✅' : '📁❌') : '❌';
    console.log(`  ${exists} ${t.name.padEnd(35)} ${t.logo || 'NULL'}`);
  });

  await sql.end();
})();
