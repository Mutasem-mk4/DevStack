import postgres from "postgres"

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres"

export const sql = postgres(connectionString, {
  max: 5,
  idle_timeout: 20,
})

export type Tool = {
  id: string
  name: string
  slug: string
  description: string | null
  url: string
  category: string
  source: string | null
  github_url: string | null
  github_stars: number
  ph_upvotes: number
  hn_score: number
  logo: string | null
  status: "pending" | "approved" | "rejected"
  featured: boolean
  new: boolean
  created_at: string
  updated_at: string
}
