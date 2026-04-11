import * as cheerio from "cheerio"

const devToolTopics = [
  "developer-tools",
  "cli",
  "terminal",
  "editor",
  "ide",
  "debugging",
  "testing",
  "framework",
  "library",
  "runtime",
  "compiler",
  "bundler",
  "linter",
  "formatter",
  "devops",
  "ci-cd",
  "monitoring",
  "logging",
  "database",
  "orm",
  "api",
  "authentication",
  "ai",
  "machine-learning",
  "nlp",
  "codegen",
  "low-code",
  "no-code",
]

export async function fetchGitHubTrendingTools(): Promise<
  Array<{
    name: string
    description: string
    url: string
    category: string
    source: string
    github_stars: number
    github_url: string
  }>
> {
  try {
    // Fetch trending repos from GitHub
    const html = await fetch("https://github.com/trending?since=weekly").then(
      (r) => r.text()
    )

    const $ = cheerio.load(html)
    const repos: Array<{
      name: string
      description: string
      url: string
      category: string
      source: string
      github_stars: number
      github_url: string
    }> = []

    $("article.Box-row").each((_, el) => {
      const $el = $(el)
      const href = $el.find("h2 a").attr("href")
      const description = $el.find("p").text().trim() || ""

      // Better star extraction: find the star count link
      const $starLink = $el.find("a.Link--muted.d-inline-block.mr-3").filter(function() {
        return $(this).find("svg.octicon-star").length > 0
      }).first()
      const starsText = $starLink.text().trim()
      const stars = parseStarCount(starsText)

      if (!href) return

      const repoName = href.replace("/", "")
      const fullName = href.replace(/^\//, "")

      // Simple heuristic: if description has dev keywords, include it
      const devKeywords = [
        "cli", "tool", "framework", "library", "sdk", "api", "runtime",
        "compiler", "bundler", "linter", "editor", "debugger", "testing",
        "orm", "database", "auth", "monitor", "terminal", "dev", "developer",
        "ai", "machine learning", "codegen", "generator", "boilerplate",
      ]

      const hasDevKeyword = devKeywords.some((kw) =>
        (description + " " + repoName).toLowerCase().includes(kw)
      )

      if (hasDevKeyword || stars >= 500) {
        repos.push({
          name: repoName,
          description: description.slice(0, 200),
          url: `https://github.com${href}`,
          category: categorize(description),
          source: "github-trending",
          github_stars: stars,
          github_url: `https://github.com${href}`,
        })
      }
    })

    return repos
  } catch (err) {
    console.error("❌ GitHub trending fetch failed:", err)
    return []
  }
}

function parseStarCount(text: string): number {
  // Extract just the number part, handle "1.2k", "12,345", etc.
  const cleaned = text.replace(/,/g, "").trim()
  const match = cleaned.match(/^([\d.]+)k?/i)
  if (!match) return 0

  let num = parseFloat(match[1])
  if (cleaned.toLowerCase().includes("k")) {
    num *= 1000
  }

  // Sanity check: GitHub repos don't have more than 500k stars
  if (num > 500000) {
    // Likely a parsing error (text included something else)
    return 0
  }

  return Math.round(num)
}

function categorize(description: string): string {
  const lower = description.toLowerCase()
  if (lower.includes("ai") || lower.includes("machine learning") || lower.includes("llm") || lower.includes("gpt")) return "AI/ML"
  if (lower.includes("database") || lower.includes("orm") || lower.includes("sql") || lower.includes("postgres")) return "Database"
  if (lower.includes("ui") || lower.includes("design") || lower.includes("css") || lower.includes("component")) return "Design"
  if (lower.includes("auth") || lower.includes("security") || lower.includes("oauth")) return "Security"
  if (lower.includes("mobile") || lower.includes("react native") || lower.includes("flutter")) return "Mobile"
  if (lower.includes("deploy") || lower.includes("ci/cd") || lower.includes("kubernetes") || lower.includes("docker")) return "Infrastructure"
  return "DevTools"
}
