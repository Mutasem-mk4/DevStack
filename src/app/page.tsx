"use client"

import { useState, useEffect, useMemo, useCallback, useRef } from "react"
import ToolCard from "@/components/ToolCard"
import Newsletter from "@/components/Newsletter"

interface Tool {
  id: string
  name: string
  description: string
  url: string
  category: string
  source: string | null
  github_stars: number
  ph_upvotes: number
  hn_score: number
  logo: string | null
  status: string
  featured: boolean
  new: boolean
  created_at: string
}

const categories = [
  "All", "AI/ML", "DevTools", "Database", "Design",
  "Productivity", "Security", "Infrastructure", "Mobile",
]

const categoryEmojis: Record<string, string> = {
  "AI/ML": "🤖", DevTools: "⚡", Database: "🗄️", Design: "🎨",
  Productivity: "📋", Security: "🔒", Infrastructure: "☁️", Mobile: "📱",
}

type SortOption = "trending" | "newest" | "stars" | "alpha"

export default function Home() {
  const [tools, setTools] = useState<Tool[]>([])
  const [featuredTools, setFeaturedTools] = useState<Tool[]>([])
  const [activeCategory, setActiveCategory] = useState("All")
  const [sortBy, setSortBy] = useState<SortOption>("trending")
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [showSearch, setShowSearch] = useState(false)
  const toolsSectionRef = useRef<HTMLDivElement>(null)

  // Fetch all tools once
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true)
      const res = await fetch("/api/tools?limit=200&status=approved")
      const data = await res.json()
      const all = data.tools || []
      setTools(all)
      setFeaturedTools(all.filter((t: Tool) => t.featured))
      setLoading(false)
    }
    fetchAll()
  }, [])

  // Smart sorting: trending = weighted score of stars + recency + featured
  const sortedTools = useMemo(() => {
    let filtered = tools

    // Category filter
    if (activeCategory !== "All") {
      filtered = filtered.filter((t) => t.category === activeCategory)
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
    }

    // Sort
    const now = Date.now()
    const dayMs = 86400000

    switch (sortBy) {
      case "trending":
        return [...filtered].sort((a, b) => {
          // Weighted score: featured (100k) + stars (1x) + recency (bonus)
          const scoreA = (a.featured ? 100000 : 0) + a.github_stars + Math.max(0, 10000 - (now - new Date(a.created_at).getTime()) / dayMs * 100)
          const scoreB = (b.featured ? 100000 : 0) + b.github_stars + Math.max(0, 10000 - (now - new Date(b.created_at).getTime()) / dayMs * 100)
          return scoreB - scoreA
        })
      case "newest":
        return [...filtered].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      case "stars":
        return [...filtered].sort((a, b) => b.github_stars - a.github_stars)
      case "alpha":
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
      default:
        return filtered
    }
  }, [tools, activeCategory, sortBy, searchQuery])

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: tools.length }
    tools.forEach((t) => {
      counts[t.category] = (counts[t.category] || 0) + 1
    })
    return counts
  }, [tools])

  // Stats
  const totalStars = tools.reduce((s, t) => s + t.github_stars, 0)
  const newThisWeek = tools.filter(
    (t) => (Date.now() - new Date(t.created_at).getTime()) / 86400000 <= 7
  ).length

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#635bff]/10 blur-[100px] rounded-full" style={{ animation: "pulse-glow 8s ease-in-out infinite" }} />
        <div className="absolute top-40 right-10 w-64 h-64 bg-[#00d4ff]/10 blur-[100px] rounded-full" style={{ animation: "pulse-glow 10s ease-in-out infinite 2s" }} />
        <div className="absolute bottom-10 left-1/3 w-48 h-48 bg-[#3dd68f]/8 blur-[80px] rounded-full" style={{ animation: "pulse-glow 7s ease-in-out infinite 4s" }} />

        <div className="max-w-[1200px] mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#3dd68f] animate-pulse" />
            <span className="text-white/70 text-[13px] font-medium">
              {featuredTools.length} featured &middot; {tools.length} tools &middot; Updated live
            </span>
          </div>

          <h1 className="text-[48px] md:text-[72px] lg:text-[80px] font-semibold leading-[1.00] tracking-tight mb-6">
            <span className="gradient-text">Every new dev tool</span>
            <br />
            <span className="text-white">all in one place</span>
          </h1>

          <p className="text-white/50 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto mb-10">
            Automatically discovered from Product Hunt, GitHub Trending, Hacker News &mdash; curated, reviewed, and updated every 6 hours.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => toolsSectionRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="bg-gradient-to-r from-[#635bff] to-[#7c73ff] hover:from-[#7c73ff] hover:to-[#948eff] text-white text-[15px] font-semibold px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-[#635bff]/30 inline-flex items-center justify-center gap-2"
            >
              Browse Tools
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <a
              href="#submit"
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[15px] font-semibold px-8 py-3.5 rounded-full transition-all backdrop-blur-sm"
            >
              Submit a Tool
            </a>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto mt-12">
            {[
              { value: tools.length.toString(), label: "Tools" },
              { value: totalStars > 0 ? `${(totalStars / 1000).toFixed(0)}k` : "—", label: "Total Stars" },
              { value: newThisWeek.toString(), label: "This Week" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-white text-xl font-semibold" style={{ letterSpacing: "-0.5px" }}>
                  {stat.value}
                </div>
                <div className="text-white/30 text-[12px] font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      {featuredTools.length > 0 && (
        <section id="featured" className="py-16 px-6 border-y border-white/5">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <span className="text-[#ff9f1c]">★</span>
                <h2 className="text-white text-xl font-semibold">Top Picks</h2>
                <span className="text-white/30 text-sm">— hand-ranked</span>
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6 snap-x snap-mandatory">
              {featuredTools.slice(0, 8).map((tool, i) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-shrink-0 w-[280px] snap-start rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 group ${
                    i === 0
                      ? "bg-gradient-to-br from-[#635bff]/20 to-[#00d4ff]/15 border border-[#635bff]/30 shadow-lg shadow-[#635bff]/5"
                      : "glass-card"
                  }`}
                >
                  {/* Header row: logo + rank badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                      {tool.logo && tool.logo.startsWith('http') ? (
                        <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain" />
                      ) : tool.logo && tool.logo.startsWith('/logos/') ? (
                        <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain" />
                      ) : (
                        <span className="text-lg">{categoryEmojis[tool.category] || '🛠️'}</span>
                      )}
                    </div>
                    <span className={`text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      i === 0 ? "bg-[#ff9f1c] text-[#0a2540]" :
                      i === 1 ? "bg-[#d4d4d4] text-[#0a2540]" :
                      i === 2 ? "bg-[#cd7f32] text-white" :
                      "bg-white/5 text-white/30"
                    }`}>
                      {i + 1}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="text-white text-[14px] font-semibold mb-1.5 truncate group-hover:text-[#a8a3ff] transition-colors">
                    {tool.name}
                  </h3>

                  {/* Stars + tags */}
                  <div className="flex items-center gap-1.5 mb-2.5">
                    {tool.github_stars > 0 && (
                      <span className="text-white/35 text-[11px]">
                        ★ {tool.github_stars >= 1000 ? `${(tool.github_stars / 1000).toFixed(1)}k` : tool.github_stars}
                      </span>
                    )}
                    {tool.new && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#3dd68f]/15 text-[#3dd68f] uppercase">
                        New
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-white/35 text-[11px] leading-relaxed line-clamp-2">
                    {tool.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works — compact */}
      <section className="py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-3 gap-6">
            {[
              { icon: "🔍", title: "4 sources scanned", desc: "PH, GitHub, HN, Dev.to" },
              { icon: "⚡", title: "Quality filtered", desc: "Min 10 upvotes / 200 stars" },
              { icon: "✅", title: "Auto-approved", desc: "1000+ stars = instant live" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-white text-[14px] font-semibold mb-1">{item.title}</div>
                <div className="text-white/30 text-[12px]">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Tools Section */}
      <section id="tools" ref={toolsSectionRef} className="py-12 px-6 relative">
        <div className="max-w-[1200px] mx-auto">
          {/* Sticky toolbar */}
          <div className="sticky top-16 z-40 bg-[#0a2540]/90 backdrop-blur-xl border border-white/5 rounded-2xl p-4 mb-8 -mx-4">
            {/* Search + Sort row */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" viewBox="0 0 16 16" fill="none">
                  <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tools..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white text-[14px] placeholder:text-white/25 focus:outline-none focus:border-[#635bff]/50 focus:ring-1 focus:ring-[#635bff]/20 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Sort dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-white/30 text-[13px] hidden md:inline">Sort:</span>
                <div className="flex bg-white/5 rounded-xl p-1 border border-white/5">
                  {([
                    { key: "trending", label: "Trending" },
                    { key: "newest", label: "Newest" },
                    { key: "stars", label: "Stars" },
                    { key: "alpha", label: "A-Z" },
                  ] as const).map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setSortBy(s.key)}
                      className={`text-[13px] font-medium px-3 py-1.5 rounded-lg transition-all ${
                        sortBy === s.key
                          ? "bg-[#635bff] text-white shadow-sm"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[12px] font-medium px-3 py-1.5 rounded-full transition-all ${
                    activeCategory === cat
                      ? "bg-[#635bff] text-white shadow-sm"
                      : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {cat !== "All" && <span className="mr-1">{categoryEmojis[cat]}</span>}
                  {cat}
                  <span className="ml-1 opacity-50">{categoryCounts[cat] || 0}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results info */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-white/30 text-[13px]">
              Showing <span className="text-white/60 font-medium">{sortedTools.length}</span> tools
              {activeCategory !== "All" && <span> in <span className="text-white/60">{activeCategory}</span></span>}
              {searchQuery && <span> matching "<span className="text-white/60">{searchQuery}</span>"</span>}
            </p>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5" />
                    <div className="w-16 h-5 rounded-full bg-white/5" />
                  </div>
                  <div className="w-32 h-6 rounded bg-white/5 mb-3" />
                  <div className="w-full h-4 rounded bg-white/5 mb-2" />
                  <div className="w-3/4 h-4 rounded bg-white/5 mb-5" />
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <div className="w-20 h-6 rounded-full bg-white/5" />
                    <div className="w-8 h-8 rounded-full bg-white/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : sortedTools.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-4">{searchQuery ? "🔍" : "📭"}</div>
              <p className="text-white/50 text-[16px] mb-2">
                {searchQuery ? "No tools match your search" : "No tools in this category yet"}
              </p>
              <p className="text-white/30 text-[14px]">
                {searchQuery ? "Try a different search term" : "Check back — we discover new tools every 6 hours"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sortedTools.map((tool, i) => (
                <div
                  key={tool.id}
                  style={{
                    animationDelay: `${Math.min(i * 40, 400)}ms`,
                    animation: "fadeInUp 0.4s ease both",
                  }}
                >
                  <ToolCard
                    tool={{
                      id: tool.id,
                      name: tool.name,
                      description: tool.description || "",
                      category: tool.category as any,
                      url: tool.url,
                      logo: tool.logo || categoryEmojis[tool.category] || "🛠️",
                      dateAdded: tool.created_at,
                      featured: tool.featured,
                      new: tool.new,
                    }}
                    index={i}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-white text-3xl md:text-5xl font-semibold mb-4">Loved by developers</h2>
            <p className="text-white/50 text-[18px] max-w-lg mx-auto">Here&apos;s what our community has to say</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "DevStack is the first thing I check every Monday. Saved me hours of research.", name: "Sarah Chen", role: "Senior Engineer @ Vercel", avatar: "SC" },
              { quote: "Found 3 tools this week that completely changed my workflow. This is gold.", name: "Marcus Rivera", role: "Indie Developer", avatar: "MR" },
              { quote: "The curation quality is insane. Every tool listed is actually worth trying.", name: "Aisha Patel", role: "CTO @ LaunchPad", avatar: "AP" },
            ].map((t, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 flex flex-col">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-[#ff9f1c]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-white/70 text-[15px] leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center text-white text-[12px] font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white text-[14px] font-medium">{t.name}</div>
                    <div className="text-white/40 text-[13px]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit */}
      <section id="submit" className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="relative glass-card rounded-3xl p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#635bff]/5 via-transparent to-[#00d4ff]/5 pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#635bff]/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#00d4ff]/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative">
              <h2 className="text-white text-3xl md:text-5xl font-semibold mb-4">Built something cool?</h2>
              <p className="text-white/50 text-[18px] leading-relaxed max-w-lg mx-auto mb-8">
                Submit your dev tool to get featured in front of 12,000+ developers actively looking for new tools.
              </p>
              <a
                href="mailto:hello@devstack.tools"
                className="inline-flex items-center gap-2 bg-white text-[#0a2540] font-semibold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-white/20 hover:-translate-y-0.5"
              >
                Submit Your Tool
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* Animation styles */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  )
}
