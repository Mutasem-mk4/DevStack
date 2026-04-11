const fs = require('fs');
const path = require('path');
const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

async function dl(url, retries = 2) {
  for (let i = 0; i <= retries; i++) {
    try {
      const r = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36'
        },
        signal: AbortSignal.timeout(8000)
      });
      if (!r.ok) continue;
      const b = Buffer.from(await r.arrayBuffer());
      const isPng = b[0] === 0x89 && b[1] === 0x50;
      const isGif = b[0] === 0x47 && b[1] === 0x49;
      const isJpg = b[0] === 0xff && b[1] === 0xd8;
      const isIco = b[0] === 0x00 && b[1] === 0x00;
      const isSvg = b.toString('utf8', 0, 10).includes('<svg');
      if (isPng || isGif || isJpg || isIco || isSvg) {
        if (b.length >= 400) {
          return { buffer: b, size: b.length, isSvg };
        }
      }
    } catch {}
  }
  return null;
}

(async () => {
  const tools = [
    { name: 'Supabase', domains: ['supabase.com'], slug: 'supabase' },
    { name: 'GitHub Copilot X', domains: ['github.com'], slug: 'github' },
    { name: 'Cursor', domains: ['cursor.com'], slug: 'cursor' },
    { name: 'Bun', domains: ['bun.sh'], slug: 'bun' },
    { name: 'Anthropic', domains: ['anthropic.com'], slug: 'anthropic' },
    { name: 'Windsurf', domains: ['windsurf.com'], slug: 'windsurf' },
    { name: 'n8n', domains: ['n8n.io'], slug: 'n8n' },
    { name: 'Continue', domains: ['continue.dev'], slug: 'continue' },
    { name: 'Google', domains: ['google.com'], slug: 'google' },
    { name: 'Antigravity', domains: ['antigravity.dev'], slug: 'antigravity' },
    { name: 'Gemini', domains: ['gemini.google.com', 'ai.google.dev'], slug: 'gemini' },
    { name: 'Expo', domains: ['expo.dev'], slug: 'expo' },
    { name: 'Vercel', domains: ['vercel.com'], slug: 'vercel' },
    { name: 'Raycast', domains: ['raycast.com'], slug: 'raycast' },
    { name: 'Hono', domains: ['hono.dev'], slug: 'hono' },
    { name: 'Drizzle', domains: ['orm.drizzle.team', 'drizzle.team'], slug: 'drizzle' },
    { name: 'Warp', domains: ['warp.dev'], slug: 'warp' },
    { name: 'Linear', domains: ['linear.app'], slug: 'linear' },
    { name: 'Clerk', domains: ['clerk.com'], slug: 'clerk' },
    { name: 'Figma', domains: ['figma.com'], slug: 'figma' },
    { name: 'OpenAI', domains: ['openai.com'], slug: 'openai' },
    { name: 'DeepMind', domains: ['deepmind.google', 'google.com/deepmind'], slug: 'deepmind' },
  ];

  // Clear old files
  fs.readdirSync(logosDir).forEach(f => fs.rmSync(path.join(logosDir, f)));
  console.log('Cleared old logos\n');

  for (const tool of tools) {
    let saved = false;
    let source = '';

    // 1. Unavatar.io — free, real brand logos
    if (!saved) {
      for (const domain of tool.domains) {
        const result = await dl(`https://unavatar.io/${domain}?fallback=false`);
        if (result) {
          const ext = result.isSvg ? 'svg' : 'png';
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.${ext}`), result.buffer);
          saved = true;
          source = `Unavatar (${domain})`;
          break;
        }
      }
    }

    // 2. Clearbit
    if (!saved) {
      for (const domain of tool.domains) {
        const result = await dl(`https://logo.clearbit.com/${domain}?size=256`);
        if (result) {
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), result.buffer);
          saved = true;
          source = `Clearbit (${domain})`;
          break;
        }
      }
    }

    // 3. Google favicon (high res)
    if (!saved) {
      for (const domain of tool.domains) {
        const result = await dl(`https://www.google.com/s2/favicons?domain=${domain}&sz=256`);
        if (result && result.size > 400) {
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), result.buffer);
          saved = true;
          source = `Google (${domain})`;
          break;
        }
      }
    }

    if (saved) {
      console.log(`✅ ${tool.name.padEnd(25)} → ${source}`);
    } else {
      console.log(`❌ ${tool.name.padEnd(25)} → No logo found`);
    }
  }

  // List files
  const files = fs.readdirSync(logosDir);
  console.log(`\n✅ ${files.length} logos downloaded`);
  files.forEach(f => {
    const b = fs.readFileSync(path.join(logosDir, f));
    console.log(`   ${f.padEnd(30)} ${b.length} bytes`);
  });
})();
