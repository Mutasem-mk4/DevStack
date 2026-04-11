import axios from "axios"

interface HNItem {
  id: number
  title: string
  url?: string
  text?: string
  score: number
  by: string
  time: number
  type: string
  descendants?: number
}

const toolKeywords = [
  "tool",
  "library",
  "framework",
  "cli",
  "sdk",
  "api",
  "package",
  "plugin",
  "extension",
  "editor",
  "compiler",
  "runtime",
  "database",
  "orm",
  "template",
  "boilerplate",
  "starter",
  "generator",
  "bundler",
  "linter",
]

export async function fetchHackerNewsTools(): Promise<
  Array<{
    name: string
    description: string
    url: string
    category: string
    source: string
    github_stars: number
    hn_score: number
    github_url?: string
  }>
> {
  try {
    // Get recent Show HN posts
    const { data: ids } = await axios.get<number[]>(
      "https://hacker-news.firebaseio.com/v0/showstories.json"
    )

    const recentIds = ids.slice(0, 30)
    const items = await Promise.all(
      recentIds.map((id) =>
        axios
          .get<HNItem>(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
          .then((r) => r.data)
          .catch(() => null)
      )
    )

    const validItems = items.filter(
      (item): item is HNItem =>
        item !== null &&
        !!item.url &&
        item.score >= 5 &&
        (toolKeywords.some((kw) =>
          item.title.toLowerCase().includes(kw)
        ) || item.title.toLowerCase().startsWith("show hn:"))
    )

    return validItems.map((item) => ({
      name: extractName(item.title, item.url!),
      description: item.title.replace(/^show hn:\s*/i, ""),
      url: item.url!,
      category: "DevTools",
      source: "hackernews",
      github_stars: 0,
      hn_score: item.score,
    }))
  } catch (err) {
    console.error("❌ Hacker News fetch failed:", err)
    return []
  }
}

function extractName(title: string, url: string): string {
  // Try to extract from URL domain
  try {
    const domain = new URL(url).hostname.replace("www.", "")
    const name = domain.split(".")[0]
    return name.charAt(0).toUpperCase() + name.slice(1)
  } catch {
    // Fallback to first 3 words of title
    const cleaned = title.replace(/^show hn:\s*/i, "")
    return cleaned.split(" ").slice(0, 3).join(" ")
  }
}
