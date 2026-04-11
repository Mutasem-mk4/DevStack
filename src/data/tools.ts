export interface Tool {
  id: string
  name: string
  description: string
  category: Category
  url: string
  logo: string
  dateAdded: string
  featured?: boolean
  new?: boolean
}

export type Category =
  | "All"
  | "AI/ML"
  | "DevTools"
  | "Database"
  | "Design"
  | "Productivity"
  | "Security"
  | "Infrastructure"
  | "Mobile"

export const categories: Category[] = [
  "All",
  "AI/ML",
  "DevTools",
  "Database",
  "Design",
  "Productivity",
  "Security",
  "Infrastructure",
  "Mobile",
]

export const tools: Tool[] = [
  {
    id: "1",
    name: "Cursor",
    description: "AI-powered code editor built for pair programming with an AI assistant that understands your entire codebase.",
    category: "DevTools",
    url: "https://cursor.com",
    logo: "⚡",
    dateAdded: "2026-04-01",
    featured: true,
    new: true,
  },
  {
    id: "2",
    name: "v0 by Vercel",
    description: "Generative UI platform — create fully functional React components with natural language prompts.",
    category: "AI/ML",
    url: "https://v0.dev",
    logo: "▲",
    dateAdded: "2026-03-28",
    featured: true,
  },
  {
    id: "3",
    name: "Supabase",
    description: "Open-source Firebase alternative with PostgreSQL, real-time subscriptions, auth, and edge functions.",
    category: "Database",
    url: "https://supabase.com",
    logo: "◆",
    dateAdded: "2026-03-25",
  },
  {
    id: "4",
    name: "Figma AI",
    description: "AI-powered design tools built directly into Figma — generate layouts, copy variations, and more.",
    category: "Design",
    url: "https://figma.com",
    logo: "◎",
    dateAdded: "2026-03-22",
    new: true,
  },
  {
    id: "5",
    name: "Linear",
    description: "Streamlined issue tracking and project management built for speed, with keyboard-first workflows.",
    category: "Productivity",
    url: "https://linear.app",
    logo: "◈",
    dateAdded: "2026-03-20",
    featured: true,
  },
  {
    id: "6",
    name: "Clerk",
    description: "Drop-in authentication with pre-built components for sign-in, sign-up, user profiles, and organizations.",
    category: "Security",
    url: "https://clerk.com",
    logo: "◇",
    dateAdded: "2026-03-18",
  },
  {
    id: "7",
    name: "Bun",
    description: "All-in-one JavaScript runtime, bundler, transpiler, test runner, and package manager — 10x faster than Node.",
    category: "DevTools",
    url: "https://bun.sh",
    logo: "●",
    dateAdded: "2026-03-15",
  },
  {
    id: "8",
    name: "Hono",
    description: "Ultrafast, lightweight web framework for Cloudflare Workers, Deno, Bun, and Node.js.",
    category: "Infrastructure",
    url: "https://hono.dev",
    logo: "◇",
    dateAdded: "2026-03-12",
  },
  {
    id: "9",
    name: "Expo Router",
    description: "File-based routing for React Native apps with universal links and nested layouts.",
    category: "Mobile",
    url: "https://expo.dev",
    logo: "◉",
    dateAdded: "2026-03-10",
  },
  {
    id: "10",
    name: "Drizzle ORM",
    description: "Headless TypeScript ORM with a focus on type safety, developer experience, and SQL-like syntax.",
    category: "Database",
    url: "https://orm.drizzle.team",
    logo: "◈",
    dateAdded: "2026-03-08",
  },
  {
    id: "11",
    name: "Warp",
    description: "Rust-based terminal with AI command search, block-based output, and team-shared workflows.",
    category: "DevTools",
    url: "https://warp.dev",
    logo: "▸",
    dateAdded: "2026-03-05",
  },
  {
    id: "12",
    name: "Raycast",
    description: "Extendable macOS launcher with AI assistant, clipboard history, window management, and 1000+ extensions.",
    category: "Productivity",
    url: "https://raycast.com",
    logo: "◐",
    dateAdded: "2026-03-01",
  },
]
