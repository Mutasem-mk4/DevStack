"use client"

import { Tool } from "@/data/tools"

interface ToolCardProps {
  tool: Tool
  index?: number
}

const categoryColors: Record<string, { bg: string; text: string; dot: string }> = {
  "AI/ML": { bg: "rgba(99,91,255,0.08)", text: "#a8a3ff", dot: "#635bff" },
  DevTools: { bg: "rgba(0,212,255,0.08)", text: "#5ce4ff", dot: "#00d4ff" },
  Database: { bg: "rgba(61,214,143,0.08)", text: "#6de8a8", dot: "#3dd68f" },
  Design: { bg: "rgba(230,59,109,0.08)", text: "#f06b8f", dot: "#e63b6d" },
  Productivity: { bg: "rgba(255,159,28,0.08)", text: "#ffb347", dot: "#ff9f1c" },
  Security: { bg: "rgba(255,91,91,0.08)", text: "#ff8a8a", dot: "#ff5b5b" },
  Infrastructure: { bg: "rgba(124,115,255,0.08)", text: "#9b93ff", dot: "#7c73ff" },
  Mobile: { bg: "rgba(0,212,255,0.08)", text: "#5ce4ff", dot: "#00d4ff" },
}

export default function ToolCard({ tool, index = 0 }: ToolCardProps) {
  const colors = categoryColors[tool.category] || categoryColors.DevTools

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group glass-card rounded-xl p-5 transition-all duration-200 hover:bg-white/[0.06] hover:border-white/10 block"
    >
      {/* Logo + name row */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
          {tool.logo && tool.logo.startsWith('http') ? (
            <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain" />
          ) : tool.logo && tool.logo.startsWith('/logos/') ? (
            <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain" />
          ) : (
            <span className="text-lg">{tool.logo || '🛠️'}</span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-white text-[14px] font-semibold truncate group-hover:text-[#a8a3ff] transition-colors">
            {tool.name}
          </h3>
          <div className="flex items-center gap-1.5">
            <span className="text-white/30 text-[11px]">{tool.category}</span>
            {tool.new && (
              <>
                <span className="text-white/15">·</span>
                <span className="text-[#3dd68f] text-[10px] font-semibold uppercase tracking-wide">New</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-white/35 text-[12px] leading-relaxed line-clamp-2 mb-3">
        {tool.description}
      </p>

      {/* Bottom: stars + arrow */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex items-center gap-2">
          {tool.github_stars > 0 && (
            <span className="text-white/25 text-[11px] flex items-center gap-1">
              <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z"/>
              </svg>
              {tool.github_stars >= 1000 ? `${(tool.github_stars / 1000).toFixed(1)}k` : tool.github_stars}
            </span>
          )}
        </div>

        <svg className="w-3.5 h-3.5 text-white/15 group-hover:text-white/50 group-hover:translate-x-0.5 transition-all" viewBox="0 0 16 16" fill="none">
          <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </a>
  )
}
