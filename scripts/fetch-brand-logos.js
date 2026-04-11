const fs = require('fs');
const path = require('path');
const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

async function dl(url) {
  try {
    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const b = Buffer.from(await r.arrayBuffer());
    const isImg = (b[0]===0x89&&b[1]===0x50)||(b[0]===0x47&&b[1]===0x49)||(b[0]===0xff&&b[1]===0xd8)||(b[0]===0x00&&b[1]===0x00)||b.toString('utf8',0,5).includes('<svg');
    return { ok: r.ok, status: r.status, size: b.length, isImg, buffer: b };
  } catch(e) {
    return { ok: false, status: 0, size: 0, isImg: false, error: e.message };
  }
}

(async () => {
  const tools = [
    { name: 'Supabase', domain: 'supabase.com', slug: 'supabase' },
    { name: 'GitHub Copilot X', domain: 'github.com', slug: 'github' },
    { name: 'Cursor', domain: 'cursor.com', slug: 'cursor' },
    { name: 'Bun', domain: 'bun.sh', slug: 'bun' },
    { name: 'Claude Code (Anthropic)', domain: 'anthropic.com', slug: 'anthropic' },
    { name: 'Windsurf (Codeium)', domain: 'windsurf.com', slug: 'windsurf' },
    { name: 'n8n', domain: 'n8n.io', slug: 'n8n' },
    { name: 'Continue.dev', domain: 'continue.dev', slug: 'continue' },
    { name: 'Gemini Code Assist (Google)', domain: 'google.com', slug: 'google' },
    { name: 'Antigravity', domain: 'antigravity.dev', slug: 'antigravity' },
    { name: 'Gemini CLI', domain: 'ai.google.dev', slug: 'gemini-cli' },
    { name: 'Expo Router', domain: 'expo.dev', slug: 'expo' },
    { name: 'Vercel v0', domain: 'vercel.com', slug: 'vercel' },
    { name: 'Raycast', domain: 'raycast.com', slug: 'raycast' },
    { name: 'Hono', domain: 'hono.dev', slug: 'hono' },
    { name: 'Drizzle ORM', domain: 'drizzle.team', slug: 'drizzle' },
    { name: 'Warp', domain: 'warp.dev', slug: 'warp' },
    { name: 'Linear', domain: 'linear.app', slug: 'linear' },
    { name: 'Clerk', domain: 'clerk.com', slug: 'clerk' },
    { name: 'Figma AI', domain: 'figma.com', slug: 'figma' },
    { name: 'GPT-5.4 (OpenAI)', domain: 'openai.com', slug: 'openai' },
    { name: 'Claude Opus 4.6 (Anthropic)', domain: 'anthropic.com', slug: 'anthropic-opus' },
    { name: 'Gemini 3.1 (Google DeepMind)', domain: 'deepmind.google', slug: 'deepmind' },
    { name: 'Claude 4.5 Sonnet (Anthropic)', domain: 'anthropic.com', slug: 'anthropic-sonnet' },
  ];

  for (const tool of tools) {
    let saved = false;

    // Source 1: Brandfetch
    const bfUrl = `https://cdn.brandfetch.io/${tool.domain}?w=128&h=128&theme=dark`;
    const bf = await dl(bfUrl);
    if (bf.isImg && bf.size > 300) {
      const ext = bf.buffer.toString('utf8',0,5).includes('<svg') ? 'svg' : 'png';
      fs.writeFileSync(path.join(logosDir, `${tool.slug}.${ext}`), bf.buffer);
      console.log(`✅ ${tool.name.padEnd(35)} → Brandfetch (${ext})`);
      saved = true;
    }

    // Source 2: Brandfetch light theme
    if (!saved) {
      const bfUrl2 = `https://cdn.brandfetch.io/${tool.domain}?w=128&h=128&theme=light`;
      const bf2 = await dl(bfUrl2);
      if (bf2.isImg && bf2.size > 300) {
        const ext = bf2.buffer.toString('utf8',0,5).includes('<svg') ? 'svg' : 'png';
        fs.writeFileSync(path.join(logosDir, `${tool.slug}.${ext}`), bf2.buffer);
        console.log(`✅ ${tool.name.padEnd(35)} → Brandfetch light (${ext})`);
        saved = true;
      }
    }

    // Source 3: Clearbit
    if (!saved) {
      const cbUrl = `https://logo.clearbit.com/${tool.domain}?size=256`;
      const cb = await dl(cbUrl);
      if (cb.isImg && cb.size > 300) {
        fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), cb.buffer);
        console.log(`✅ ${tool.name.padEnd(35)} → Clearbit`);
        saved = true;
      }
    }

    // Source 4: Google favicon
    if (!saved) {
      const gUrl = `https://www.google.com/s2/favicons?domain=${tool.domain}&sz=256`;
      const g = await dl(gUrl);
      if (g.isImg && g.size > 300) {
        fs.writeFileSync(path.join(logosDir, `${tool.slug}.png`), g.buffer);
        console.log(`✅ ${tool.name.padEnd(35)} → Google`);
        saved = true;
      }
    }

    if (!saved) {
      console.log(`❌ ${tool.name.padEnd(35)} → No logo from any source`);
    }
  }
})();
