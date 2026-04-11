import { sql } from "@/lib/database"
import { fetchProductHuntTools } from "@/lib/sources/producthunt"
import { fetchHackerNewsTools } from "@/lib/sources/hackerrnews"
import { fetchHackerNewsNewTools } from "@/lib/sources/hackerrnews-top"
import { fetchGitHubTrendingTools } from "@/lib/sources/github"
import { fetchDevToTools } from "@/lib/sources/devto"
import { fetchNPMNewPackages } from "@/lib/sources/npm"
import { fetchToolLogo } from "@/lib/logo-resolver"
import stringSimilarity from "string-similarity"

interface ToolInput {
  name: string
  description: string
  url: string
  category: string
  source: string
  github_stars: number
  github_url?: string | null
  ph_upvotes?: number
  hn_score?: number
}

export async function runDiscoveryPipeline() {
  console.log("🚀 Starting tool discovery pipeline...")
  const results = { added: 0, skipped: 0, errors: 0 }

  // 1. Fetch from all sources in parallel
  const [phTools, hnTools, hnTopTools, ghTools, devTools, npmTools] = await Promise.all([
    fetchProductHuntTools(),
    fetchHackerNewsTools(),
    fetchHackerNewsNewTools(),
    fetchGitHubTrendingTools(),
    fetchDevToTools(),
    fetchNPMNewPackages(),
  ])

  console.log(
    `📊 Fetched: PH=${phTools.length}, HN=${hnTools.length}, HN-Top=${hnTopTools.length}, GH=${ghTools.length}, Dev.to=${devTools.length}, NPM=${npmTools.length}`
  )

  // 2. Merge all tools
  const allTools: ToolInput[] = [
    ...phTools,
    ...hnTools,
    ...hnTopTools,
    ...ghTools,
    ...devTools,
    ...npmTools,
  ]

  // 3. Get existing tools for dedup
  const existingTools = await sql`SELECT name, slug, url FROM tools`
  const existingNames = existingTools.map((t) => t.name.toLowerCase())
  const existingUrls = existingTools.map((t) => t.url?.toLowerCase())

  // 4. Deduplicate & quality filter
  for (const tool of allTools) {
    try {
      // Check if already exists (exact name match)
      if (existingNames.includes(tool.name.toLowerCase())) {
        results.skipped++
        continue
      }

      // Check URL match
      if (tool.url && existingUrls.includes(tool.url.toLowerCase())) {
        results.skipped++
        continue
      }

      // Check fuzzy name match (higher threshold = less aggressive)
      const isDuplicate = existingNames.some(
        (name) => stringSimilarity.compareTwoStrings(tool.name.toLowerCase(), name) > 0.92
      )
      if (isDuplicate) {
        results.skipped++
        continue
      }

      // Quality filter: minimum thresholds
      const passesQuality = qualityFilter(tool)
      if (!passesQuality) {
        console.log(`⏭ Skipped (quality): ${tool.name}`)
        results.skipped++
        continue
      }

      // 5. Fetch logo automatically
      const logo = await fetchToolLogo(tool.name, tool.url, tool.github_url)

      // 6. Insert into database
      try {
        await sql`
          INSERT INTO tools (name, description, url, category, source, github_stars, github_url, ph_upvotes, hn_score, logo, status, new, featured)
          VALUES (${tool.name}, ${tool.description.slice(0, 500)}, ${tool.url}, ${tool.category}, ${tool.source}, ${tool.github_stars}, ${tool.github_url || null}, ${tool.ph_upvotes || 0}, ${tool.hn_score || 0}, ${logo}, 'pending', true, false)
        `
        console.log(`✅ Added: ${tool.name} (${tool.source}) [logo: ${logo}]`)
        results.added++
      } catch (insertErr: any) {
        // Handle unique constraint violation
        if (insertErr.code === "23505") {
          results.skipped++
        } else {
          console.error(`❌ Insert failed for ${tool.name}:`, insertErr.message)
          results.errors++
        }
      }
    } catch (err: any) {
      console.error(`❌ Error processing ${tool.name}:`, err.message)
      results.errors++
    }
  }

  console.log(
    `🏁 Pipeline complete: ${results.added} added, ${results.skipped} skipped, ${results.errors} errors`
  )
  return results
}

function qualityFilter(tool: ToolInput): boolean {
  // Relaxed thresholds to discover more tools
  if (tool.source === "producthunt" && (tool.ph_upvotes || 0) < 5) return false
  if (tool.source === "hackernews" && (tool.hn_score || 0) < 5) return false
  if (tool.source === "github-trending" && tool.github_stars < 50) return false
  if (tool.source === "devto") return true
  return true
}

export async function autoApproveTools(minStars = 1000) {
  const result = await sql`
    UPDATE tools SET status = 'approved', updated_at = NOW()
    WHERE status = 'pending' AND github_stars >= ${minStars}
    RETURNING id
  `
  if (result.length > 0) {
    console.log(`✅ Auto-approved ${result.length} tools (≥${minStars} GitHub stars)`)
  }
  return { approved: result.length }
}

/**
 * Auto-prune old tools that are no longer relevant:
 * - Non-featured tools with <500 stars and created >90 days ago
 * - Tools from github-trending source with <2k stars that are >60 days old
 * - Rejected tools older than 30 days
 */
export async function autoPruneTools() {
  const results = { pruned: 0 }

  // Prune old non-featured, low-engagement tools
  const prunedLow = await sql`
    DELETE FROM tools
    WHERE status = 'approved'
      AND featured = false
      AND github_stars < 500
      AND created_at < NOW() - INTERVAL '90 days'
    RETURNING id
  `
  results.pruned += prunedLow.length

  // Prune old github-trending noise that didn't grow
  const prunedGh = await sql`
    DELETE FROM tools
    WHERE status = 'approved'
      AND source = 'github-trending'
      AND github_stars < 2000
      AND created_at < NOW() - INTERVAL '60 days'
    RETURNING id
  `
  results.pruned += prunedGh.length

  // Clean up rejected tools older than 30 days
  const prunedRejected = await sql`
    DELETE FROM tools
    WHERE status = 'rejected'
      AND created_at < NOW() - INTERVAL '30 days'
    RETURNING id
  `
  results.pruned += prunedRejected.length

  if (results.pruned > 0) {
    console.log(`🧹 Auto-pruned ${results.pruned} outdated tools`)
  }
  return results
}
