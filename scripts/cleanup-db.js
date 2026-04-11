const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

// Tools to REMOVE — outdated versions, duplicates, noise repos
const removeNames = [
  // Old model versions (superseded by 2026 versions)
  'GPT-4o (OpenAI)',
  'Claude Sonnet 4 (Anthropic)',
  'Gemini 2.5 Pro (Google)',
  'Llama 4 (Meta)',
  'GPT-5.2 (OpenAI)', // GPT-5.4 is the latest
  'Llama 4.2 (Meta)', // Keep Llama 4.2 — it's current

  // Old tool duplicates (replaced by newer entries)
  'Claude Code', // Old version — replaced by 'Claude Code (Anthropic)'
  'GitHub Copilot', // Old version — replaced by 'GitHub Copilot X'
  'Continue', // Old version — replaced by 'Continue.dev'

  // GitHub trending noise — repos that aren't standalone products
  'google-ai-edge/gallery',
  'HKUDS/DeepTutor',
  'NousResearch/hermes-agent',
  'google-ai-edge/LiteRT-LM',
  'multica-ai/multica',
  'siddharthvaddem/openscreen',
  'forrestchang/andrej-karpathy-skills',
  'NVIDIA/personaplex',
  'onyx-dot-app/onyx',
  'google-research/timesfm',
  'luongnv89/claude-howto',

  // v0 by Vercel duplicate (we have Vercel v0)
  'v0 by Vercel',
];

async function cleanup() {
  try {
    console.log('Cleaning up old/duplicate tools...\n');

    for (const name of removeNames) {
      const result = await sql`
        DELETE FROM tools WHERE name = ${name}
      `;
      if (result.count > 0) {
        console.log(`  ✓ Removed: ${name}`);
      }
    }

    // Verify what's left
    const remaining = await sql`
      SELECT name, category, github_stars, featured, source
      FROM tools
      WHERE status = 'approved'
      ORDER BY github_stars DESC
    `;

    console.log(`\n✅ Remaining tools: ${remaining.length}\n`);
    remaining.forEach((t, i) => {
      const tag = t.featured ? '⭐' : '  ';
      const stars = t.github_stars > 0 ? `★${(t.github_stars / 1000).toFixed(0)}k` : 'Model';
      console.log(`  ${tag} ${i + 1}. ${t.name.padEnd(38)} | ${t.category.padEnd(15)} | ${stars}`);
    });

    await sql.end();
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

cleanup();
