const postgres = require('postgres');
const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');
const fs = require('fs');

(async () => {
  const tools = [
    { name: 'Supabase', slug: 'supabase' },
    { name: 'GitHub Copilot X', slug: 'github' },
    { name: 'Cursor', slug: 'cursor' },
    { name: 'Bun', slug: 'bun' },
    { name: 'Claude Code (Anthropic)', slug: 'anthropic' },
    { name: 'Windsurf (Codeium)', slug: 'windsurf' },
    { name: 'n8n', slug: 'n8n' },
    { name: 'Continue.dev', slug: 'continue' },
    { name: 'Gemini Code Assist (Google)', slug: 'google' },
    { name: 'Antigravity', slug: 'antigravity' },
    { name: 'Gemini CLI', slug: 'gemini-cli' },
    { name: 'Expo Router', slug: 'expo' },
    { name: 'Vercel v0', slug: 'vercel' },
    { name: 'Raycast', slug: 'raycast' },
    { name: 'Hono', slug: 'hono' },
    { name: 'Drizzle ORM', slug: 'drizzle' },
    { name: 'Warp', slug: 'warp' },
    { name: 'Linear', slug: 'linear' },
    { name: 'Clerk', slug: 'clerk' },
    { name: 'Figma AI', slug: 'figma' },
    { name: 'GPT-5.4 (OpenAI)', slug: 'openai' },
    { name: 'Claude Opus 4.6 (Anthropic)', slug: 'anthropic-opus' },
    { name: 'Gemini 3.1 (Google DeepMind)', slug: 'deepmind' },
    { name: 'Claude 4.5 Sonnet (Anthropic)', slug: 'anthropic-sonnet' },
  ];

  for (const tool of tools) {
    // Find the actual file
    const files = fs.readdirSync('public/logos');
    const logoFile = files.find(f => f.startsWith(tool.slug) && (f.endsWith('.png') || f.endsWith('.svg') || f.endsWith('.ico')));

    if (logoFile) {
      const logoPath = `/logos/${logoFile}`;
      await sql`UPDATE tools SET logo = ${logoPath} WHERE LOWER(name) = LOWER(${tool.name})`;
      console.log(`✅ ${tool.name.padEnd(35)} → ${logoPath}`);
    } else {
      console.log(`❌ ${tool.name.padEnd(35)} → File not found`);
    }
  }

  // Verify
  const all = await sql`SELECT name, logo FROM tools WHERE status='approved' ORDER BY github_stars DESC`;
  const missing = all.filter(t => !t.logo);
  console.log(`\n✅ ${all.length - missing.length}/${all.length} tools have logos`);
  missing.forEach(t => console.log(`   ❌ ${t.name}`));

  await sql.end();
})();
