"use client"

import { useState } from "react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="newsletter" className="py-24 px-6 relative">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#635bff]/20 via-[#00d4ff]/10 to-[#3dd68f]/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-[800px] mx-auto relative">
        <div className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          {/* Gradient border effect */}
          <div className="absolute inset-0 rounded-3xl p-px bg-gradient-to-r from-[#635bff] via-transparent to-[#00d4ff] opacity-20 pointer-events-none" />

          <div className="relative">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#635bff]/30">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none">
                <path d="M3 8L10.5 13.5C11.2 14 12.1 14 12.8 13.5L21 8M4 17V7C4 5.89543 4.89543 5 6 5H18C19.1046 5 20 5.89543 20 7V17C20 18.1046 19.1046 19 18 19H6C4.89543 19 4 18.1046 4 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <h2 className="text-white text-3xl md:text-5xl font-semibold leading-tight mb-4">
              Stay ahead of the curve
            </h2>
            <p className="text-white/50 text-[18px] leading-relaxed max-w-lg mx-auto mb-8">
              Join 12,000+ developers getting a weekly digest of the best new tools, every Monday morning.
            </p>

            {submitted ? (
              <div className="flex items-center justify-center gap-2 text-[#3dd68f] text-[16px] font-medium">
                <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                You&apos;re in. Check your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3.5 text-white text-[15px] placeholder:text-white/30 focus:outline-none focus:border-[#635bff]/50 focus:ring-2 focus:ring-[#635bff]/20 transition-all"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#635bff] to-[#7c73ff] hover:from-[#7c73ff] hover:to-[#948eff] text-white text-[15px] font-semibold px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-[#635bff]/30 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="text-white/30 text-[13px] mt-4">
              Free forever. No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
