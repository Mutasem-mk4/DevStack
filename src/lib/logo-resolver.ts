import { writeFileSync, mkdirSync, existsSync } from "fs"
import { join } from "path"

const LOGOS_DIR = "public/logos"

/**
 * Automatically fetch and save a logo for a tool.
 * Tries multiple sources in order of quality:
 * 1. GitHub org avatar (for github repos)
 * 2. Clearbit Logo API
 * 3. Google S2 Favicons
 * 4. DuckDuckGo Favicons
 * 5. Generated initial as fallback
 */
export async function fetchToolLogo(
  name: string,
  url: string,
  githubUrl?: string | null
): Promise<string> {
  const slug = slugify(name)

  // 1. GitHub org avatar
  if (githubUrl || url.includes("github.com")) {
    const ghUrl = githubUrl || url
    const match = ghUrl.match(/github\.com\/([^/]+)/)
    if (match) {
      const org = match[1]
      const logoUrl = `https://github.com/${org}.png?size=128`
      const downloaded = await downloadLogo(logoUrl, `${slug}.png`)
      if (downloaded) return `/logos/${slug}.png`
    }
  }

  // 2. Extract domain for favicon APIs
  const domain = extractDomain(url)
  if (!domain) {
    return generateInitialLogo(slug, name)
  }

  // 3. Clearbit Logo API (best quality)
  const clearbitUrl = `https://logo.clearbit.com/${domain}?size=128`
  const clearbitResult = await downloadLogo(clearbitUrl, `${slug}-clearbit.png`)
  if (clearbitResult) return `/logos/${slug}-clearbit.png`

  // 4. Google S2 Favicons
  const googleUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
  const googleResult = await downloadLogo(googleUrl, `${slug}-google.png`)
  if (googleResult) return `/logos/${slug}-google.png`

  // 5. DuckDuckGo Favicons
  const ddgUrl = `https://icons.duckduckgo.com/ip3/${domain}.ico`
  const ddgResult = await downloadLogo(ddgUrl, `${slug}-ddg.png`)
  if (ddgResult) return `/logos/${slug}-ddg.png`

  // 6. Fallback: generate SVG with initial
  return generateInitialLogo(slug, name)
}

function extractDomain(url: string): string | null {
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`)
    return u.hostname.replace("www.", "")
  } catch {
    return null
  }
}

async function downloadLogo(
  imageUrl: string,
  filename: string
): Promise<boolean> {
  try {
    if (!existsSync(LOGOS_DIR)) {
      mkdirSync(LOGOS_DIR, { recursive: true })
    }

    const response = await fetch(imageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    })

    if (!response.ok) return false

    const buffer = Buffer.from(await response.arrayBuffer())

    // Validate it's an image (check first bytes)
    const isPng = buffer[0] === 0x89 && buffer[1] === 0x50
    const isGif = buffer[0] === 0x47 && buffer[1] === 0x49
    const isJpg = buffer[0] === 0xff && buffer[1] === 0xd8
    const isIco = buffer[0] === 0x00 && buffer[1] === 0x00
    const isSvg = buffer.toString("utf8", 0, 5).includes("<svg")

    if (!isPng && !isGif && !isJpg && !isIco && !isSvg) {
      return false
    }

    // Check minimum size (at least 500 bytes for a real image)
    if (buffer.length < 500) return false

    const filePath = join(LOGOS_DIR, filename)
    writeFileSync(filePath, buffer)

    return true
  } catch {
    return false
  }
}

function generateInitialLogo(slug: string, name: string): string {
  if (!existsSync(LOGOS_DIR)) {
    mkdirSync(LOGOS_DIR, { recursive: true })
  }

  const initial = name.charAt(0).toUpperCase()
  const colors = [
    "#635bff", "#00d4ff", "#3dd68f", "#ff9f1c", "#e63b6d",
    "#7c73ff", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6",
    "#06b6d4", "#ec4899", "#14b8a6", "#f97316", "#64748b",
  ]
  const colorIndex = slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % colors.length
  const color = colors[colorIndex]

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="${color}"/>
  <text x="64" y="82" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="64" font-weight="700" fill="white">${initial}</text>
</svg>`

  const filename = `${slug}-gen.svg`
  const filePath = join(LOGOS_DIR, filename)
  writeFileSync(filePath, svg)

  return `/logos/${filename}`
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .substring(0, 40)
}
