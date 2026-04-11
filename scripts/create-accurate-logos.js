const fs = require('fs');
const path = require('path');
const logosDir = 'public/logos';
if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

const logos = {
  // Supabase: Green infinity-like symbol on dark
  'supabase': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#3ecf8e"/><path d="M64 28 C64 28 40 50 40 70 C40 86 52 98 64 98 C76 98 88 86 88 70 C88 50 64 28 64 28Z" fill="#fff" opacity=".2"/><path d="M64 36 C64 36 48 54 48 70 C48 82 56 90 64 90 C72 90 80 82 80 70 C80 54 64 36 64 36Z" fill="#fff" opacity=".4"/></svg>`,

  // GitHub: White octocat silhouette on dark
  'github': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#24292e"/><circle cx="64" cy="64" r="32" fill="#fff" opacity=".9"/><path d="M56 52 L56 68 C56 70 58 72 60 72 C62 72 64 70 64 68 C64 66 62 64 60 64 L58 64 C58 58 62 54 68 54 C74 54 78 58 78 64 C78 70 74 74 68 74 L68 70" fill="none" stroke="#24292e" stroke-width="3" stroke-linecap="round"/></svg>`,

  // Cursor: White cursor arrow on dark bg
  'cursor': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#0a0a0a"/><path d="M44 36 L44 92 L58 78 L72 92 L84 92 L62 60 L58 56 L44 36Z" fill="#fff"/></svg>`,

  // Bun: Yellow cluster of circles on white
  'bun': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#fbf0df"/><circle cx="52" cy="48" r="20" fill="#0a0a0a"/><circle cx="76" cy="48" r="20" fill="#0a0a0a"/><circle cx="40" cy="72" r="20" fill="#0a0a0a"/><circle cx="88" cy="72" r="20" fill="#0a0a0a"/><circle cx="64" cy="60" r="20" fill="#0a0a0a"/></svg>`,

  // Anthropic: Orange "A" on white
  'anthropic': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#fff"/><path d="M64 28 L84 92 L72 92 L68 78 L52 78 L48 92 L36 92 Z" fill="#d97736"/><path d="M55 68 L65 68 L60 52 Z" fill="#fff"/></svg>`,

  // Windsurf: Blue surfboard/wave
  'windsurf': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#0c66e5"/><path d="M36 88 L64 28 L92 88 Z" fill="#fff" opacity=".9"/><path d="M48 88 L64 48 L80 88 Z" fill="#0c66e5" opacity=".7"/></svg>`,

  // n8n: Orange "n8n" text on dark
  'n8n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#ff6d5a"/><text x="64" y="78" text-anchor="middle" font-family="system-ui" font-size="36" font-weight="800" fill="#fff">n8n</text></svg>`,

  // Continue: White play triangle on dark
  'continue': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#0a0a0a"/><path d="M48 36 L88 64 L48 92 Z" fill="#fff"/></svg>`,

  // Google: Multi-colored G
  'google': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#fff"/><path d="M64 34 C50 34 38 42 34 54 L46 54 C48 48 54 44 64 44 C74 44 82 50 84 60 L96 60 C94 44 82 34 64 34Z" fill="#4285f4"/><path d="M34 54 L34 74 L46 74 C46 68 50 64 54 62 L48 50 C42 50 34 54 34 54Z" fill="#ea4335"/><path d="M54 62 L54 82 C54 88 60 92 64 92 C70 92 76 88 78 82 L66 72 C62 76 56 74 54 70Z" fill="#34a853"/><path d="M64 44 C74 44 82 50 84 60 L96 60 C98 54 96 46 90 40 C84 34 74 32 64 36 L50 50 C50 50 54 44 64 44Z" fill="#fbbc05" opacity=".5"/></svg>`,

  // Gemini: Star/spark with gradient
  'gemini': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="gm" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4285f4"/><stop offset="50%" stop-color="#a142f4"/><stop offset="100%" stop-color="#ea4335"/></linearGradient></defs><rect width="128" height="128" rx="28" fill="#fff"/><path d="M64 20 L70 50 L100 44 L76 64 L100 84 L70 78 L64 108 L58 78 L28 84 L52 64 L28 44 L58 50 Z" fill="url(#gm)"/></svg>`,

  // Expo: Hexagonal symbol on dark
  'expo': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#000"/><path d="M64 24 L96 42 L96 78 L64 96 L32 78 L32 42 Z" fill="none" stroke="#fff" stroke-width="5"/><circle cx="64" cy="60" r="10" fill="#fff"/></svg>`,

  // Vercel: White triangle on black
  'vercel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#000"/><path d="M64 28 L100 92 L28 92 Z" fill="#fff"/></svg>`,

  // Raycast: Red/coral target
  'raycast': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#FF6363"/><circle cx="64" cy="64" r="30" fill="none" stroke="#fff" stroke-width="5"/><circle cx="64" cy="64" r="16" fill="#fff"/><circle cx="64" cy="64" r="8" fill="#FF6363"/></svg>`,

  // Hono: Orange with "H"
  'hono': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="hn" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e8590c"/><stop offset="100%" stop-color="#ff6b35"/></linearGradient></defs><rect width="128" height="128" rx="28" fill="url(#hn)"/><text x="64" y="78" text-anchor="middle" font-family="system-ui" font-size="48" font-weight="800" fill="#fff">H</text></svg>`,

  // Drizzle: Lime green with lightning bolt
  'drizzle': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#C5F74F"/><path d="M68 32 L44 68 L60 68 L52 96 L84 60 L68 60 Z" fill="#0a0a0a"/></svg>`,

  // Warp: Blue terminal blocks on dark
  'warp': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#191919"/><rect x="32" y="36" width="64" height="12" rx="4" fill="#48B0F0" opacity=".9"/><rect x="32" y="56" width="44" height="12" rx="4" fill="#48B0F0" opacity=".6"/><rect x="32" y="76" width="52" height="12" rx="4" fill="#48B0F0" opacity=".4"/><rect x="32" y="96" width="28" height="4" rx="2" fill="#48B0F0" opacity=".3"/></svg>`,

  // Linear: Indigo hexagon on black
  'linear': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#08090a"/><path d="M64 28 L92 44 L92 76 L64 92 L36 76 L36 44 Z" fill="none" stroke="#5e6ad2" stroke-width="5"/><path d="M64 44 L78 52 L78 68 L64 76 L50 68 L50 52 Z" fill="#5e6ad2" opacity=".5"/></svg>`,

  // Clerk: Purple with user icon
  'clerk': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#6c47ff"/><circle cx="64" cy="48" r="18" fill="none" stroke="#fff" stroke-width="5"/><path d="M38 90 C38 74 50 66 64 66 C78 66 90 74 90 90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`,

  // Figma: Multi-color F
  'figma': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#fff"/><rect x="40" y="22" width="24" height="42" rx="12" fill="#1e1e1e"/><rect x="64" y="22" width="24" height="42" rx="12" fill="#a259ff"/><rect x="40" y="64" width="24" height="42" rx="12" fill="#0acf83"/><rect x="64" y="64" width="24" height="42" rx="12" fill="#ff7262"/><rect x="40" y="86" width="24" height="20" rx="10" fill="#f24e1e"/></svg>`,

  // OpenAI: Green swirl
  'openai': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#fff"/><circle cx="64" cy="64" r="28" fill="none" stroke="#10a37f" stroke-width="8"/><circle cx="64" cy="64" r="14" fill="#10a37f"/></svg>`,

  // DeepMind: Google-style gradient on dark
  'deepmind': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="dm" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4285f4"/><stop offset="50%" stop-color="#a142f4"/><stop offset="100%" stop-color="#ea4335"/></linearGradient></defs><rect width="128" height="128" rx="28" fill="#1a1a2e"/><text x="64" y="56" text-anchor="middle" font-family="system-ui" font-size="20" font-weight="700" fill="url(#dm)">deep</text><text x="64" y="80" text-anchor="middle" font-family="system-ui" font-size="20" font-weight="700" fill="url(#dm)">mind</text></svg>`,

  // Antigravity: Rocket on dark
  'antigravity': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#0f0f23"/><g transform="translate(64,64)"><path d="M0,-32 L-8,-6 L8,-6 Z" fill="#818cf8"/><path d="M-6,0 L-14,18 L-6,14 L6,14 L14,18 L6,0" fill="#6366f1"/><path d="M-4,16 L0,30 L4,16" fill="#f59e0b"/><path d="M-2,16 L0,24 L2,16" fill="#fbbf24"/></g></svg>`,

  // Gemini CLI: Gemini star + terminal
  'gemini-cli': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="gc" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4285f4"/><stop offset="50%" stop-color="#a142f4"/><stop offset="100%" stop-color="#ea4335"/></linearGradient></defs><rect width="128" height="128" rx="28" fill="#1a1a2e"/><path d="M64 20 L70 50 L100 44 L76 64 L100 84 L70 78 L64 108 L58 78 L28 84 L52 64 L28 44 L58 50 Z" fill="url(#gc)" opacity=".8"/></svg>`,
};

for (const [slug, svg] of Object.entries(logos)) {
  fs.writeFileSync(path.join(logosDir, `${slug}.svg`), svg);
  console.log(`✅ ${slug.padEnd(20)}.svg created`);
}

console.log(`\n✅ ${Object.keys(logos).length} logos created`);
