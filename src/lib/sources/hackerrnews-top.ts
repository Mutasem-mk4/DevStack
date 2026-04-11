import axios from "axios"

export async function fetchHackerNewsNewTools(): Promise<
  Array<{
    name: string
    description: string
    url: string
    category: string
    source: string
    github_stars: number
    hn_score: number
  }>
> {
  try {
    // Get top stories (not just Show HN)
    const { data: ids } = await axios.get<number[]>(
      "https://hacker-news.firebaseio.com/v0/topstories.json"
    )

    const recentIds = ids.slice(0, 50)
    const items = await Promise.all(
      recentIds.map((id) =>
        axios
          .get<any>(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
          .then((r) => r.data)
          .catch(() => null)
      )
    )

    const toolKeywords = [
      "tool", "library", "framework", "cli", "sdk", "api", "package",
      "plugin", "extension", "editor", "compiler", "runtime", "database",
      "orm", "template", "boilerplate", "starter", "generator", "bundler",
      "linter", "ai", "agent", "llm", "model", "open source", "released",
      "launched", "announced", "new", "introducing", "meet",
    ]

    return items
      .filter((item): item is NonNullable<typeof item> =>
        item !== null &&
        item.url &&
        item.score >= 5 &&
        (toolKeywords.some((kw) =>
          (item.title + " " + (item.text || "")).toLowerCase().includes(kw)
        ))
      )
      .map((item) => ({
        name: extractName(item.title, item.url),
        description: item.title,
        url: item.url,
        category: categorize(item.title + " " + (item.text || "")),
        source: "hackernews-top",
        github_stars: 0,
        hn_score: item.score,
      }))
  } catch (err) {
    console.error("❌ Hacker News Top fetch failed:", err)
    return []
  }
}

function extractName(title: string, url: string): string {
  try {
    const domain = new URL(url).hostname.replace("www.", "")
    const name = domain.split(".")[0]
    return name.charAt(0).toUpperCase() + name.slice(1)
  } catch {
    return title.split(" ").slice(0, 3).join(" ")
  }
}

function categorize(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes("ai") || lower.includes("llm") || lower.includes("agent") || lower.includes("model")) return "AI/ML"
  if (lower.includes("database") || lower.includes("orm") || lower.includes("sql")) return "Database"
  if (lower.includes("ui") || lower.includes("design") || lower.includes("css")) return "Design"
  if (lower.includes("auth") || lower.includes("security")) return "Security"
  if (lower.includes("mobile") || lower.includes("react native")) return "Mobile"
  if (lower.includes("deploy") || lower.includes("kubernetes") || lower.includes("docker")) return "Infrastructure"
  return "DevTools"
}
