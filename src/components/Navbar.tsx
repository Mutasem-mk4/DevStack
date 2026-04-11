"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"

const links = [
  { href: "#tools", label: "Tools" },
  { href: "#featured", label: "Featured" },
  { href: "#newsletter", label: "Newsletter" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return
      ticking.current = true

      requestAnimationFrame(() => {
        const currentY = window.scrollY
        const direction = currentY > lastScrollY.current ? "down" : "up"

        // Scrolled state (for blur/background)
        setScrolled(currentY > 20)

        // Show/hide based on direction
        if (currentY < 80) {
          setVisible(true) // Always visible near top
        } else if (direction === "down") {
          setVisible(false) // Hide on scroll down
        } else {
          setVisible(true) // Show on scroll up
        }

        // Scroll progress
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = docHeight > 0 ? (currentY / docHeight) * 100 : 0
        setScrollProgress(progress)

        lastScrollY.current = currentY
        ticking.current = false
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-gradient-to-r from-[#635bff] via-[#00d4ff] to-[#3dd68f] origin-left transition-transform duration-150"
        style={{
          transform: `scaleX(${scrollProgress / 100})`,
          opacity: scrolled ? 1 : 0,
        }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled
            ? "bg-[#0a2540]/80 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between" style={{ height: scrolled ? "56px" : "64px" }}>
          <Link href="/" className="flex items-center gap-3 transition-transform duration-300">
            <svg
              width={scrolled ? "28" : "32"}
              height={scrolled ? "28" : "32"}
              viewBox="0 0 100 100"
              className="drop-shadow-lg transition-all duration-300"
            >
              <defs>
                <linearGradient id="navGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#635bff" />
                  <stop offset="100%" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" rx="22" fill="#0a2540" />
              <g fill="none" stroke="url(#navGrad)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="38,28 22,50 38,72" />
                <polyline points="62,28 78,50 62,72" />
                <line x1="50" y1="34" x2="50" y2="66" strokeWidth="3" opacity="0.5" />
              </g>
            </svg>
            <span
              className="text-white font-semibold tracking-tight transition-all duration-300"
              style={{ fontSize: scrolled ? "14px" : "15px" }}
            >
              DevStack
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/70 text-[14px] font-medium hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#newsletter"
              className={`text-white/70 hover:text-white font-medium transition-all duration-300 ${
                scrolled ? "text-[13px] px-3 py-1.5" : "text-[14px] px-4 py-2"
              }`}
            >
              Log in
            </a>
            <a
              href="#newsletter"
              className={`bg-[#635bff] hover:bg-[#7c73ff] text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#635bff]/30 ${
                scrolled ? "text-[13px] px-4 py-1.5" : "text-[14px] px-5 py-2"
              }`}
            >
              Get Updates
            </a>
          </div>

          <button
            className="md:hidden text-white/70 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {open ? (
                <path d="M5 5L15 15M5 15L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 6H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M3 10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M3 14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden bg-[#0a2540]/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/70 text-[16px] font-medium hover:text-white transition-colors py-2"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <a
                href="#newsletter"
                className="text-white/70 text-[16px] font-medium py-2"
                onClick={() => setOpen(false)}
              >
                Log in
              </a>
              <a
                href="#newsletter"
                className="bg-[#635bff] hover:bg-[#7c73ff] text-white text-[15px] font-semibold px-5 py-3 rounded-full text-center transition-all"
                onClick={() => setOpen(false)}
              >
                Get Updates
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
