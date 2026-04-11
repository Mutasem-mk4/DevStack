"use client"

import { useState, useEffect, useCallback } from "react"

interface Tool {
  id: string
  name: string
  description: string
  url: string
  category: string
  source: string
  github_stars: number
  ph_upvotes: number
  hn_score: number
  created_at: string
}

export default function AdminPage() {
  const [pendingTools, setPendingTools] = useState<Tool[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const fetchPending = useCallback(async () => {
    setLoading(true)
    const res = await fetch("/api/admin/tools")
    const data = await res.json()
    setPendingTools(data.tools || [])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchPending()
  }, [fetchPending])

  const handleBulkAction = async (action: "approve" | "reject") => {
    if (selectedIds.size === 0) return
    setActionLoading(true)

    await fetch("/api/admin/tools", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        ids: Array.from(selectedIds),
      }),
    })

    setSelectedIds(new Set())
    await fetchPending()
    setActionLoading(false)
  }

  const handleSingleAction = async (id: string, action: "approve" | "reject") => {
    setActionLoading(true)
    await fetch("/api/admin/tools", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ids: [id] }),
    })
    await fetchPending()
    setActionLoading(false)
  }

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelectedIds(next)
  }

  const selectAll = () => {
    if (selectedIds.size === pendingTools.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(pendingTools.map((t) => t.id)))
    }
  }

  return (
    <div className="min-h-screen bg-[#0a2540] pt-24 pb-12 px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-3xl font-semibold mb-2">
              Admin — Pending Tools
            </h1>
            <p className="text-white/50">
              {pendingTools.length} tool{pendingTools.length !== 1 ? "s" : ""} awaiting review
            </p>
          </div>

          {selectedIds.size > 0 && (
            <div className="flex gap-3">
              <button
                onClick={() => handleBulkAction("approve")}
                disabled={actionLoading}
                className="bg-[#3dd68f] hover:bg-[#4de8a0] text-[#0a2540] font-semibold px-5 py-2.5 rounded-full transition-all disabled:opacity-50"
              >
                Approve {selectedIds.size}
              </button>
              <button
                onClick={() => handleBulkAction("reject")}
                disabled={actionLoading}
                className="bg-white/10 hover:bg-red-500/20 text-white/70 hover:text-red-400 font-semibold px-5 py-2.5 rounded-full transition-all disabled:opacity-50"
              >
                Reject {selectedIds.size}
              </button>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={selectAll}
            className="text-white/60 hover:text-white text-[14px] font-medium transition-colors"
          >
            {selectedIds.size === pendingTools.length ? "Deselect All" : "Select All"}
          </button>
          <button
            onClick={fetchPending}
            className="text-white/60 hover:text-white text-[14px] font-medium transition-colors"
          >
            ↻ Refresh
          </button>
          <a
            href="/api/discover"
            className="text-[#635bff] hover:text-[#7c73ff] text-[14px] font-medium transition-colors"
          >
            Run Discovery →
          </a>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-20 text-white/30">Loading...</div>
        ) : pendingTools.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-white/20 text-5xl mb-4">✓</div>
            <p className="text-white/50 text-[16px]">
              No pending tools. Everything is reviewed!
            </p>
          </div>
        ) : (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 w-10">
                      <input
                        type="checkbox"
                        checked={selectedIds.size === pendingTools.length && pendingTools.length > 0}
                        onChange={selectAll}
                        className="w-4 h-4 accent-[#635bff]"
                      />
                    </th>
                    <th className="text-left text-white/40 text-[12px] font-semibold uppercase tracking-wider p-4">
                      Tool
                    </th>
                    <th className="text-left text-white/40 text-[12px] font-semibold uppercase tracking-wider p-4 hidden md:table-cell">
                      Description
                    </th>
                    <th className="text-left text-white/40 text-[12px] font-semibold uppercase tracking-wider p-4">
                      Source
                    </th>
                    <th className="text-left text-white/40 text-[12px] font-semibold uppercase tracking-wider p-4 hidden lg:table-cell">
                      Metrics
                    </th>
                    <th className="text-right text-white/40 text-[12px] font-semibold uppercase tracking-wider p-4">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pendingTools.map((tool) => (
                    <tr
                      key={tool.id}
                      className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(tool.id)}
                          onChange={() => toggleSelect(tool.id)}
                          className="w-4 h-4 accent-[#635bff]"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white font-medium hover:text-[#a8a3ff] transition-colors"
                          >
                            {tool.name}
                          </a>
                          <span className="text-white/20 text-[12px] px-2 py-0.5 rounded-full bg-white/5">
                            {tool.category}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell">
                        <p className="text-white/50 text-[13px] max-w-xs truncate">
                          {tool.description}
                        </p>
                      </td>
                      <td className="p-4">
                        <SourceBadge source={tool.source} />
                      </td>
                      <td className="p-4 hidden lg:table-cell">
                        <div className="flex gap-3 text-[12px] text-white/40">
                          {tool.github_stars > 0 && (
                            <span>★ {tool.github_stars.toLocaleString()}</span>
                          )}
                          {tool.ph_upvotes > 0 && (
                            <span>▲ {tool.ph_upvotes}</span>
                          )}
                          {tool.hn_score > 0 && <span>⬡ {tool.hn_score}</span>}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleSingleAction(tool.id, "approve")}
                            disabled={actionLoading}
                            className="text-[#3dd68f] hover:bg-[#3dd68f]/10 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => handleSingleAction(tool.id, "reject")}
                            disabled={actionLoading}
                            className="text-white/30 hover:text-red-400 hover:bg-red-500/10 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SourceBadge({ source }: { source: string }) {
  const colors: Record<string, string> = {
    producthunt: "bg-orange-500/15 text-orange-400",
    hackernews: "bg-yellow-500/15 text-yellow-400",
    "github-trending": "bg-white/10 text-white/60",
    devto: "bg-blue-500/15 text-blue-400",
  }

  return (
    <span
      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${colors[source] || "bg-white/5 text-white/40"}`}
    >
      {source.replace("-", " ")}
    </span>
  )
}
