import axios from "axios"

export async function fetchDevToTools(): Promise<
  Array<{
    name: string
    description: string
    url: string
    category: string
    source: string
    github_stars: number
    github_url?: string
  }>
> {
  try {
    const { data } = await axios.get(
      "https://dev.to/api/articles",
      {
        params: {
          tag: "devtools",
          top: 10,
        },
      }
    )

    const toolKeywords = [
      "launch",
      "release",
      "introducing",
      "announcing",
      "new tool",
      "built",
      "open source",
      "just shipped",
    ]

    return data
      .filter((article: any) => {
        const titleLower = (article.title || "").toLowerCase()
        const descLower = (article.description || "").toLowerCase()
        return toolKeywords.some(
          (kw) => titleLower.includes(kw) || descLower.includes(kw)
        )
      })
      .map((article: any) => ({
        name: extractToolName(article.title),
        description: article.description || article.title,
        url: article.url,
        category: "DevTools",
        source: "devto",
        github_stars: 0,
      }))
  } catch (err) {
    console.error("❌ Dev.to fetch failed:", err)
    return []
  }
}

function extractToolName(title: string): string {
  // Try patterns like "Introducing X", "Meet X", "X: A new Y"
  const patterns = [
    /introducing\s+(.+)/i,
    /meet\s+(.+)/i,
    /([^:]+):\s*a\s+new/i,
    /([^—]+)\s*—/i,
  ]

  for (const pattern of patterns) {
    const match = title.match(pattern)
    if (match) {
      const name = match[1].trim()
      if (name.length > 1 && name.length < 40) return name
    }
  }

  return title.split(" ").slice(0, 3).join(" ")
}
