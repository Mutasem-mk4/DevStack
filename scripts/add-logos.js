const postgres = require('postgres');
const fs = require('fs');
const path = require('path');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

// Tool logos - SVG icons stored in public/logos/
const logos = {
  'GPT-5.4 (OpenAI)': 'openai.svg',
  'Claude Opus 4.6 (Anthropic)': 'anthropic.svg',
  'Gemini 3.1 (Google DeepMind)': 'google.svg',
  'Claude 4.5 Sonnet (Anthropic)': 'anthropic.svg',
  'GPT-5.2 (OpenAI)': 'openai.svg',
  'Llama 4.2 (Meta)': 'meta.svg',
  'Cursor': 'cursor.svg',
  'Claude Code (Anthropic)': 'anthropic.svg',
  'GitHub Copilot X': 'github.svg',
  'Gemini Code Assist (Google)': 'google.svg',
  'Windsurf (Codeium)': 'codeium.svg',
  'Continue.dev': 'continue.svg',
  'Antigravity': 'antigravity.svg',
  'Vercel v0': 'vercel.svg',
  'Supabase': 'supabase.svg',
  'n8n': 'n8n.svg',
};

async function updateLogos() {
  try {
    const logosDir = 'public/logos';
    if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

    // Generate logo SVGs for each tool
    const logoFiles = {
      'openai.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="oai" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#10a37f"/><stop offset="100%" stop-color="#19c37d"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oai)"/><text x="20" y="26" text-anchor="middle" font-family="system-ui" font-size="18" font-weight="700" fill="white">O</text></svg>`,
      'anthropic.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="ant" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#d97736"/><stop offset="100%" stop-color="#c96442"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#ant)"/><text x="20" y="26" text-anchor="middle" font-family="system-ui" font-size="18" font-weight="700" fill="white">A</text></svg>`,
      'google.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#fff"/><circle cx="16" cy="20" r="5" fill="#4285f4"/><circle cx="24" cy="20" r="5" fill="#ea4335"/><circle cx="20" cy="16" r="5" fill="#fbbc05"/><circle cx="20" cy="24" r="5" fill="#34a853" opacity=".7"/></svg>`,
      'meta.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="mta" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0668E1"/><stop offset="100%" stop-color="#0081FB"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#mta)"/><text x="20" y="26" text-anchor="middle" font-family="system-ui" font-size="18" font-weight="700" fill="white">M</text></svg>`,
      'cursor.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0a0a0a"/><polygon points="14,10 14,30 20,24 26,30 26,10 20,16" fill="#fff"/></svg>`,
      'github.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#24292e"/><path d="M20 8C13.37 8 8 13.37 8 20c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4 1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58C28.56 29.8 32 25.3 32 20 32 13.37 26.63 8 20 8z" fill="#fff"/></svg>`,
      'codeium.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0c66e5"/><path d="M12 28l8-16 8 16H12z" fill="white" opacity=".9"/><path d="M16 28l4-8 4 8H16z" fill="#0c66e5"/></svg>`,
      'continue.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0a0a0a"/><path d="M14 14l12 6-12 6V14z" fill="#fff"/></svg>`,
      'antigravity.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#635bff"/><path d="M20 10v20M12 18l8-8 8 8" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      'vercel.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#000"/><polygon points="20,10 30,28 10,28" fill="#fff"/></svg>`,
      'supabase.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#3ecf8e"/><path d="M24 8L14 32M24 8l4 8M20 22l4 10" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
      'n8n.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#ff6d5a"/><text x="20" y="26" text-anchor="middle" font-family="system-ui" font-size="14" font-weight="800" fill="white">n8n</text></svg>`,
    };

    // Write logo files
    for (const [filename, svg] of Object.entries(logoFiles)) {
      fs.writeFileSync(path.join(logosDir, filename), svg);
    }
    console.log(`✓ Generated ${Object.keys(logoFiles).length} logo files`);

    // Update database
    for (const [toolName, logoFile] of Object.entries(logos)) {
      const logoPath = `/logos/${logoFile}`;
      const existing = await sql`SELECT id FROM tools WHERE LOWER(name) = LOWER(${toolName})`;
      
      if (existing.length > 0) {
        await sql`UPDATE tools SET logo = ${logoPath} WHERE id = ${existing[0].id}`;
        console.log(`  Set logo: ${toolName} → ${logoPath}`);
      } else {
        console.log(`  ⚠ Tool not found: ${toolName}`);
      }
    }

    // Verify
    const result = await sql`SELECT name, logo FROM tools WHERE logo IS NOT NULL AND featured = true ORDER BY github_stars DESC`;
    console.log(`\n✅ Tools with logos: ${result.length}`);
    result.forEach(t => console.log(`  ${t.logo.padEnd(25)} ${t.name}`));

    await sql.end();
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

updateLogos();
