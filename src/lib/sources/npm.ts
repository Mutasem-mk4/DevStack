import axios from "axios"

export async function fetchNPMNewPackages(): Promise<
  Array<{
    name: string
    description: string
    url: string
    category: string
    source: string
    github_stars: number
  }>
> {
  try {
    const now = Date.now()
    const dayAgo = now - 86400000

    // NPM new packages from last 24 hours
    const { data } = await axios.get(
      "https://registry.npmjs.org/-/v1/search",
      {
        params: {
          text: "keywords:devtools OR keywords:cli OR keywords:framework OR keywords:ai OR keywords:tool OR keywords:library",
          size: 50,
          from: 0,
          quality: 0.1,
          popularity: 0.1,
          maintenance: 0.1,
        },
      }
    )

    const devKeywords = [
      "devtool", "cli", "framework", "library", "sdk", "api", "runtime",
      "compiler", "bundler", "linter", "editor", "debugger", "testing",
      "orm", "database", "auth", "monitor", "terminal", "dev", "developer",
      "ai", "agent", "llm", "codegen", "generator", "boilerplate",
      "template", "starter", "plugin", "extension",
    ]

    return (data.objects || [])
      .filter((pkg: any) => {
        const name = pkg.package.name.toLowerCase()
        const desc = (pkg.package.description || "").toLowerCase()
        // Filter: has dev keywords in name or description
        return devKeywords.some((kw) =>
          name.includes(kw) || desc.includes(kw)
        )
      })
      .map((pkg: any) => ({
        name: pkg.package.name,
        description: pkg.package.description || "",
        url: pkg.package.links?.homepage || pkg.package.links?.npm || `https://npmjs.com/package/${pkg.package.name}`,
        category: categorize(pkg.package.description || ""),
        source: "npm",
        github_stars: 0,
      }))
  } catch (err) {
    console.error("❌ NPM fetch failed:", err)
    return []
  }
}

function categorize(description: string): string {
  const lower = description.toLowerCase()
  if (lower.includes("ai") || lower.includes("llm") || lower.includes("agent") || lower.includes("machine learning")) return "AI/ML"
  if (lower.includes("database") || lower.includes("orm") || lower.includes("sql") || lower.includes("postgres")) return "Database"
  if (lower.includes("ui") || lower.includes("design") || lower.includes("css") || lower.includes("component")) return "Design"
  if (lower.includes("auth") || lower.includes("security") || lower.includes("oauth")) return "Security"
  if (lower.includes("mobile") || lower.includes("react native") || lower.includes("flutter")) return "Mobile"
  if (lower.includes("deploy") || lower.includes("ci/cd") || lower.includes("kubernetes") || lower.includes("docker")) return "Infrastructure"
  return "DevTools"
}
