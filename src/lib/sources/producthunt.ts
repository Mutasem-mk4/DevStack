import axios from "axios"

interface PHTool {
  name: string
  tagline: string
  url: string
  website: string
  votesCount: number
  topics: { name: string }[]
  thumbnail?: { imageUrl: string } | null
}

const devTopics = [
  "developer tools",
  "artificial intelligence",
  "productivity",
  "open source",
  "software",
  "api",
  "database",
  "cloud computing",
  "machine learning",
  "saas",
]

export async function fetchProductHuntTools(accessToken?: string): Promise<
  Array<{
    name: string
    description: string
    url: string
    category: string
    source: string
    github_stars: number
    ph_upvotes: number
    github_url?: string
  }>
> {
  const token = accessToken || process.env.PRODUCT_HUNT_TOKEN
  if (!token) {
    console.warn("⚠ No PRODUCT_HUNT_TOKEN set, skipping Product Hunt fetch")
    return []
  }

  try {
    const query = `
      query posts($first: Int!, $order: PostOrder!) {
        posts(first: $first, order: $order) {
          nodes {
            name
            tagline
            url
            website
            votesCount
            topics {
              name
            }
            thumbnail {
              imageUr
l
            }
          }
        }
      }
    `

    const { data } = await axios.post(
      "https://api.producthunt.com/v2/api/graphql",
      { query, variables: { first: 50, order: "VOTES" } },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    )

    const posts: PHTool[] = data.data?.posts?.nodes || []

    return posts
      .filter((post) => {
        const topicNames = post.topics.map((t) => t.name.toLowerCase())
        return devTopics.some((dt) => topicNames.includes(dt))
      })
      .map((post) => ({
        name: post.name,
        description: post.tagline,
        url: post.website || post.url,
        category: categorize(post.topics.map((t) => t.name)),
        source: "producthunt",
        github_stars: 0,
        ph_upvotes: post.votesCount,
      }))
  } catch (err) {
    console.error("❌ Product Hunt fetch failed:", err)
    return []
  }
}

function categorize(topics: string[]): string {
  const lower = topics.map((t) => t.toLowerCase())
  if (lower.includes("artificial intelligence") || lower.includes("machine learning")) return "AI/ML"
  if (lower.includes("database")) return "Database"
  if (lower.includes("developer tools")) return "DevTools"
  if (lower.includes("productivity")) return "Productivity"
  if (lower.includes("open source")) return "DevTools"
  if (lower.includes("api")) return "Infrastructure"
  if (lower.includes("saas")) return "Productivity"
  if (lower.includes("cloud computing")) return "Infrastructure"
  if (lower.includes("software")) return "DevTools"
  return "DevTools"
}
