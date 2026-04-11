const fs = require('fs');
const path = require('path');
const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

async function dl(url) {
  try {
    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36' }
    });
    const b = Buffer.from(await r.arrayBuffer());
    const isPng = b[0]===0x89&&b[1]===0x50;
    const isGif = b[0]===0x47&&b[1]===0x49;
    const isJpg = b[0]===0xff&&b[1]===0xd8;
    const isIco = b[0]===0x00&&b[1]===0x00;
    const isSvg = b.toString('utf8',0,10).includes('<svg');
    const isImg = isPng || isGif || isJpg || isIco || isSvg;
    return { ok: r.ok, status: r.status, size: b.length, isImg, isSvg, buffer: b };
  } catch(e) {
    return { ok: false, status: 0, size: 0, isImg: false, isSvg: false, error: e.message };
  }
}

(async () => {
  const tools = [
    { name: 'Supabase', domains: ['supabase.com'], slug: 'supabase' },
    { name: 'GitHub Copilot X', domains: ['github.com'], slug: 'github' },
    { name: 'Cursor', domains: ['cursor.com'], slug: 'cursor' },
    { name: 'Bun', domains: ['bun.sh'], slug: 'bun' },
    { name: 'Claude Code (Anthropic)', domains: ['anthropic.com'], slug: 'anthropic' },
    { name: 'Windsurf (Codeium)', domains: ['windsurf.com', 'codeium.com'], slug: 'windsurf' },
    { name: 'n8n', domains: ['n8n.io'], slug: 'n8n' },
    { name: 'Continue.dev', domains: ['continue.dev'], slug: 'continue' },
    { name: 'Gemini Code Assist (Google)', domains: ['google.com'], slug: 'google' },
    { name: 'Antigravity', domains: ['antigravity.dev'], slug: 'antigravity' },
    { name: 'Gemini CLI', domains: ['gemini.google.com', 'ai.google.dev'], slug: 'gemini-cli' },
    { name: 'Expo Router', domains: ['expo.dev'], slug: 'expo' },
    { name: 'Vercel v0', domains: ['vercel.com'], slug: 'vercel' },
    { name: 'Raycast', domains: ['raycast.com'], slug: 'raycast' },
    { name: 'Hono', domains: ['hono.dev'], slug: 'hono' },
    { name: 'Drizzle ORM', domains: ['orm.drizzle.team', 'drizzle.team'], slug: 'drizzle' },
    { name: 'Warp', domains: ['warp.dev'], slug: 'warp' },
    { name: 'Linear', domains: ['linear.app'], slug: 'linear' },
    { name: 'Clerk', domains: ['clerk.com'], slug: 'clerk' },
    { name: 'Figma AI', domains: ['figma.com'], slug: 'figma' },
    { name: 'GPT-5.4 (OpenAI)', domains: ['openai.com'], slug: 'openai' },
    { name: 'Claude Opus 4.6 (Anthropic)', domains: ['anthropic.com'], slug: 'anthropic-opus' },
    { name: 'Gemini 3.1 (Google DeepMind)', domains: ['deepmind.google', 'gemini.google.com'], slug: 'deepmind' },
    { name: 'Claude 4.5 Sonnet (Anthropic)', domains: ['anthropic.com'], slug: 'anthropic-sonnet' },
  ];

  for (const tool of tools) {
    let saved = false;
    let usedSource = '';

    // Source 1: Unavatar (free, no API key)
    if (!saved) {
      for (const domain of tool.domains) {
        const url = `https://unavatar.io/${domain}?fallback=false`;
        const result = await dl(url);
        if (result.isImg && result.size > 300) {
          const ext = result.isSvg ? 'svg' : 'png';
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.${ext}`), result.buffer);
          console.log(`✅ ${tool.name.padEnd(35)} → Unavatar (${domain}, ${ext})`);
          saved = true;
          usedSource = 'Unavatar';
          break;
        }
      }
    }

    // Source 2: Unavatar via Google
    if (!saved) {
      for (const domain of tool.domains) {
        const url = `https://unavatar.io/google/${domain}?fallback=false`;
        const result = await dl(url);
        if (result.isImg && result.size > 300) {
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), result.buffer);
          console.log(`✅ ${tool.name.padEnd(35)} → Unavatar/Google (${domain})`);
          saved = true;
          usedSource = 'Unavatar/Google';
          break;
        }
      }
    }

    // Source 3: Clearbit
    if (!saved) {
      for (const domain of tool.domains) {
        const url = `https://logo.clearbit.com/${domain}?size=256`;
        const result = await dl(url);
        if (result.isImg && result.size > 300) {
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), result.buffer);
          console.log(`✅ ${tool.name.padEnd(35)} → Clearbit (${domain})`);
          saved = true;
          usedSource = 'Clearbit';
          break;
        }
      }
    }

    // Source 4: Google favicon (high res)
    if (!saved) {
      for (const domain of tool.domains) {
        const url = `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;
        const result = await dl(url);
        if (result.isImg && result.size > 300) {
          fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), result.buffer);
          console.log(`✅ ${tool.name.padEnd(35)} → Google (${domain})`);
          saved = true;
          usedSource = 'Google';
          break;
        }
      }
    }

    if (!saved) {
      console.log(`❌ ${tool.name.padEnd(35)} → No logo from any source`);
    }
  }
})();
