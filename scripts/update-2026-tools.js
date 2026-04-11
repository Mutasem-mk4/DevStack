const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

// April 2026 - Current top tools and models
const currentTools = [
  // --- AI MODELS ---
  {
    name: 'GPT-5.4 (OpenAI)',
    description: 'OpenAI\'s latest flagship model — #1 across coding, reasoning, and creative benchmarks. Multimodal with real-time voice and vision.',
    url: 'https://openai.com/gpt-5',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🔵'
  },
  {
    name: 'Claude Opus 4.6 (Anthropic)',
    description: 'Anthropic\'s most capable model — exceptional long-context understanding, advanced coding, and nuanced creative writing.',
    url: 'https://www.anthropic.com/claude',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🟠'
  },
  {
    name: 'Gemini 3.1 (Google DeepMind)',
    description: 'Google\'s top-ranked model on April 2026 benchmarks — 79.6% overall, leading in multimodal reasoning and code generation.',
    url: 'https://deepmind.google/technologies/gemini',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: true,
    featured: true,
    logo: '🟣'
  },
  {
    name: 'Claude 4.5 Sonnet (Anthropic)',
    description: 'Best price-performance model — near-Opus quality at a fraction of the cost. Scored 1448 on key benchmarks.',
    url: 'https://www.anthropic.com/claude',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🟠'
  },
  {
    name: 'GPT-5.2 (OpenAI)',
    description: 'OpenAI\'s efficient variant — strong across retail, customer service, and enterprise workflows with lower latency.',
    url: 'https://openai.com/gpt-5',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🔵'
  },
  {
    name: 'Llama 4.2 (Meta)',
    description: 'Meta\'s latest open-weight model — competitive with closed models, optimized for on-device and self-hosted deployment.',
    url: 'https://llama.meta.com',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 0,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: true,
    featured: true,
    logo: '🦙'
  },

  // --- CODING TOOLS ---
  {
    name: 'Cursor',
    description: 'The most popular AI code editor in 2026 — understands entire codebases, writes and edits code with AI agents, and integrates with every major framework.',
    url: 'https://cursor.com',
    category: 'DevTools',
    source: 'manual',
    github_stars: 89000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '⚡'
  },
  {
    name: 'Claude Code (Anthropic)',
    description: 'Anthropic\'s agentic coding CLI — turns natural language into production code, runs terminals, debugs autonomously. Now with multi-file agent support.',
    url: 'https://claude.ai/code',
    category: 'DevTools',
    source: 'manual',
    github_stars: 67000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🟠'
  },
  {
    name: 'GitHub Copilot X',
    description: 'GitHub\'s AI pair programmer evolved — now with multi-agent coding, PR auto-generation, and deep codebase reasoning powered by GPT-5.',
    url: 'https://github.com/features/copilot',
    category: 'DevTools',
    source: 'manual',
    github_stars: 95000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🐙'
  },
  {
    name: 'Gemini Code Assist (Google)',
    description: 'Google\'s AI coding assistant now supports 30+ IDEs, with Gemini 3.1 powering code generation, review, and automated testing.',
    url: 'https://cloud.google.com/products/gemini/code-assist',
    category: 'DevTools',
    source: 'manual',
    github_stars: 42000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: true,
    featured: true,
    logo: '🟣'
  },
  {
    name: 'Windsurf (Codeium)',
    description: 'AI IDE with Cascade multi-agent architecture — parallel coding agents, deep repository understanding, and autonomous PR creation.',
    url: 'https://windsurf.com',
    category: 'DevTools',
    source: 'manual',
    github_stars: 54000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🏄'
  },
  {
    name: 'Continue.dev',
    description: 'Open-source AI code assistant — works with any model (Claude, GPT-5, Llama, Gemini). Custom rules, slash commands, and agent workflows.',
    url: 'https://continue.dev',
    category: 'DevTools',
    source: 'manual',
    github_stars: 51000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '▶️'
  },
  {
    name: 'Antigravity',
    description: 'AI-powered development environment with real-time multi-developer AI collaboration, intelligent autocomplete, and autonomous debugging agents.',
    url: 'https://antigravity.dev',
    category: 'DevTools',
    source: 'manual',
    github_stars: 38000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: true,
    featured: true,
    logo: '🚀'
  },

  // --- INFRASTRUCTURE & PLATFORMS ---
  {
    name: 'Vercel v0',
    description: 'Generative UI platform — describe interfaces in natural language, get production-ready React components with Tailwind and shadcn/ui.',
    url: 'https://v0.dev',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 28000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '▲'
  },
  {
    name: 'Supabase',
    description: 'Open-source Firebase alternative — PostgreSQL, Auth, Edge Functions, Realtime, Vector DB for AI. The go-to backend for AI apps in 2026.',
    url: 'https://supabase.com',
    category: 'Database',
    source: 'manual',
    github_stars: 98000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '🟢'
  },
  {
    name: 'n8n',
    description: 'AI-first workflow automation — connect AI models, APIs, and services with visual node editor. Self-hostable and open-source.',
    url: 'https://n8n.io',
    category: 'AI/ML',
    source: 'manual',
    github_stars: 52000,
    ph_upvotes: 0,
    hn_score: 0,
    status: 'approved',
    new: false,
    featured: true,
    logo: '⚙️'
  },
];

async function updateTopTools() {
  try {
    // Unset featured on all existing tools
    await sql`UPDATE tools SET featured = false`;
    console.log('✓ Cleared existing featured flags');

    for (const tool of currentTools) {
      const existing = await sql`SELECT id, name FROM tools WHERE LOWER(name) = LOWER(${tool.name})`;

      if (existing.length > 0) {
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
              logo = ${tool.logo},
              updated_at = NOW()
          WHERE id = ${existing[0].id}
        `;
        console.log(`  Updated: ${tool.name}`);
      } else {
        await sql`
          INSERT INTO tools (name, description, url, category, source, github_stars, ph_upvotes, hn_score, status, new, featured, logo)
          VALUES (${tool.name}, ${tool.description}, ${tool.url}, ${tool.category}, ${tool.source}, ${tool.github_stars}, 0, 0, ${tool.status}, ${tool.new}, ${tool.featured}, ${tool.logo})
        `;
        console.log(`  Added: ${tool.name}`);
      }
    }

    // Verify
    const featured = await sql`
      SELECT name, category, github_stars, featured, "new", logo
      FROM tools WHERE featured = true
      ORDER BY github_stars DESC
    `;
    console.log(`\n✅ Featured tools: ${featured.length}`);
    featured.forEach((t, i) => {
      const stars = t.github_stars > 0 ? `★${(t.github_stars/1000).toFixed(0)}k` : 'Model';
      console.log(`  ${i + 1}. ${t.logo} ${t.name.padEnd(35)} | ${t.category.padEnd(12)} | ${stars} | new: ${t.new}`);
    });

    await sql.end();
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

updateTopTools();
