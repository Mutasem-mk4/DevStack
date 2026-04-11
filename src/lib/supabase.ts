import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL || ""
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ""

export const supabase = createClient(supabaseUrl, supabaseKey, {
  global: {
    fetch: (...args) => fetch(...args),
  },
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
