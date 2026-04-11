const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

const topTools = [
  // Claude Code
  {
    name: 'Claude Code',
    description: 'Anthropic\'s agentic coding tool that turns natural language into production-quality code. Understands codebases, runs terminals, and debugs autonomously.',
    url: 'https://claude.ai/code',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 45000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // Gemini CLI
  {
    name: 'Gemini CLI',
    description: 'Google\'s command-line interface for Gemini AI — code generation, analysis, and task automation powered by Gemini 2.5 Pro.',
    url: 'https://ai.google.dev/gemini-api',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 38000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // Antigravity
  {
    name: 'Antigravity',
    description: 'AI-powered development environment with real-time collaboration, intelligent autocomplete, and multi-agent coding workflows.',
    url: 'https://antigravity.dev',
    category: 'DevTools',
    source: 'manual',
    github_stars: 12000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: true,
    featured: true
  },
  // GitHub Copilot
  {
    name: 'GitHub Copilot',
    description: 'AI pair programmer powered by GPT-4 and Codex — suggests whole lines or blocks of code as you type.',
    url: 'https://github.com/features/copilot',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 52000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // Continue
  {
    name: 'Continue',
    description: 'Open-source AI code assistant for VS Code and JetBrains. Works with any LLM — Claude, GPT, Llama, and more.',
    url: 'https://continue.dev',
    category: 'DevTools',
    source: 'manual',
    github_stars: 34000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // Windsurf
  {
    name: 'Windsurf (Codeium)',
    description: 'AI-powered IDE with multi-file editing, deep codebase understanding, and autonomous agent workflows.',
    url: 'https://windsurf.com',
    category: 'DevTools',
    source: 'manual',
    github_stars: 28000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // GPT-4o
  {
    name: 'GPT-4o (OpenAI)',
    description: 'OpenAI\'s most advanced multimodal model — text, vision, audio, and code in real-time with human-level performance.',
    url: 'https://openai.com/gpt-4o',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // Claude Sonnet 4
  {
    name: 'Claude Sonnet 4 (Anthropic)',
    description: 'Anthropic\'s most balanced model — exceptional coding, reasoning, and analysis at a fraction of Opus\'s cost.',
    url: 'https://www.anthropic.com/claude',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: true,
    featured: true
  },
  // Gemini 2.5 Pro
  {
    name: 'Gemini 2.5 Pro (Google)',
    description: 'Google\'s flagship reasoning model — world-class math, coding, science, and multilingual capabilities.',
    url: 'https://deepmind.google/technologies/gemini',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
  // Llama 4
  {
    name: 'Llama 4 (Meta)',
    description: 'Meta\'s open-weight foundation model — state-of-the-art open model for coding, reasoning, and multimodal tasks.',
    url: 'https://llama.meta.com',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true
  },
];

async function addTopTools() {
  try {
    // Unset featured on all existing tools first
    await sql`UPDATE tools SET featured = false`;
    console.log('✓ Cleared existing featured flags');

    for (const tool of topTools) {
      const existing = await sql`SELECT id FROM tools WHERE name = ${tool.name}`;

      if (existing.length > 0) {
        // Update existing
        await sql`
          UPDATE tools
          SET description = ${tool.description},
              url = ${tool.url},
              category = ${tool.category},
              source = ${tool.source},
              github_stars = ${tool.github_stars},
              status = ${tool.status},
              new = ${tool.new},
              featured = ${tool.featured},
              updated_at = NOW()
          WHERE name = ${tool.name}
        `;
        console.log(`  Updated: ${tool.name}`);
      } else {
        // Insert new
        await sql`
          INSERT INTO tools (name, description, url, category, source, github_stars, ph_upvotes, hn_score, status, new, featured, logo)
          VALUES (${tool.name}, ${tool.description}, ${tool.url}, ${tool.category}, ${tool.source}, ${tool.github_stars}, 0, 0, ${tool.status}, ${tool.new}, ${tool.featured}, ${null})
        `;
        console.log(`  Added: ${tool.name}`);
      }
    }

    // Verify
    const featured = await sql`SELECT name, category, featured FROM tools WHERE featured = true ORDER BY github_stars DESC`;
    console.log(`\n✅ Featured tools: ${featured.length}`);
    featured.forEach((t, i) => console.log(`  ${i + 1}. ${t.name} | ${t.category}`));

    await sql.end();
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

addTopTools();
