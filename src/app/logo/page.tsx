export default function LogoPage() {
  return (
    <div className="min-h-screen bg-[#0a2540] py-20 px-6">
      <div className="max-w-[900px] mx-auto">
        <h1 className="text-white text-3xl font-semibold mb-2">DevStack — Logo Assets</h1>
        <p className="text-white/50 mb-12">Primary logo, icon, and wordmark variations</p>

        <div className="space-y-12">
          {/* Primary Icon */}
          <div className="glass-card rounded-2xl p-10">
            <h2 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-6">Primary Icon</h2>
            <div className="flex items-center gap-8">
              <svg width="80" height="80" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="p1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#635bff" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                </defs>
                <rect width="100" height="100" rx="22" fill="#0a2540"/>
                <g fill="none" stroke="url(#p1)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="38,28 22,50 38,72"/>
                  <polyline points="62,28 78,50 62,72"/>
                  <line x1="50" y1="34" x2="50" y2="66" strokeWidth="3" opacity="0.5"/>
                </g>
              </svg>
              <div className="text-white/40 text-sm font-mono">/public/logo.svg — 100x100, code brackets on dark rounded square</div>
            </div>
          </div>

          {/* Background Variations */}
          <div className="glass-card rounded-2xl p-10">
            <h2 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-6">Background Variations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { bg: "#0a2540", label: "Dark (default)", border: false },
                { bg: "#ffffff", label: "Light", border: false },
                { bg: "#1a3a5c", label: "Surface", border: false },
                { bg: "#111111", label: "Void black", border: false },
              ].map((v) => (
                <div key={v.label} className="flex flex-col items-center gap-3">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center"
                    style={{ background: v.bg, border: v.border ? "1px solid rgba(255,255,255,0.08)" : "none" }}
                  >
                    <svg width="52" height="52" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id={`v${v.label.replace(/\s/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#635bff"/>
                          <stop offset="100%" stopColor="#00d4ff"/>
                        </linearGradient>
                      </defs>
                      {v.bg !== "#0a2540" && v.bg !== "#111111" && v.bg !== "#1a3a5c" && (
                        <>
                          <rect width="100" height="100" rx="22" fill={v.bg}/>
                          <g fill="none" stroke={`url(#v${v.label.replace(/\s/g, "")})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="38,28 22,50 38,72"/>
                            <polyline points="62,28 78,50 62,72"/>
                            <line x1="50" y1="34" x2="50" y2="66" strokeWidth="3" opacity="0.5"/>
                          </g>
                        </>
                      )}
                      {(v.bg === "#0a2540" || v.bg === "#111111" || v.bg === "#1a3a5c") && (
                        <>
                          <rect width="100" height="100" rx="22" fill="transparent"/>
                          <g fill="none" stroke={`url(#v${v.label.replace(/\s/g, "")})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="38,28 22,50 38,72"/>
                            <polyline points="62,28 78,50 62,72"/>
                            <line x1="50" y1="34" x2="50" y2="66" strokeWidth="3" opacity="0.5"/>
                          </g>
                        </>
                      )}
                    </svg>
                  </div>
                  <span className="text-white/40 text-xs">{v.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="glass-card rounded-2xl p-10">
            <h2 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-6">Sizes</h2>
            <div className="flex items-end gap-10">
              {[16, 24, 32, 48, 64, 96].map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <svg width={size} height={size} viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id={`s${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#635bff"/>
                        <stop offset="100%" stopColor="#00d4ff"/>
                      </linearGradient>
                    </defs>
                    <rect width="100" height="100" rx="22" fill="#0a2540"/>
                    <g fill="none" stroke={`url(#s${size})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="38,28 22,50 38,72"/>
                      <polyline points="62,28 78,50 62,72"/>
                      <line x1="50" y1="34" x2="50" y2="66" strokeWidth="3" opacity="0.5"/>
                    </g>
                  </svg>
                  <span className="text-white/40 text-xs">{size}px</span>
                </div>
              ))}
            </div>
          </div>

          {/* Usage */}
          <div className="glass-card rounded-2xl p-10">
            <h2 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-6">Usage</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-white font-medium mb-2">Primary Icon (logo.svg)</p>
                <p className="text-white/40">Use in navigation bars, app icons, and social media profiles</p>
              </div>
              <div>
                <p className="text-white font-medium mb-2">Favicon (favicon.svg)</p>
                <p className="text-white/40">Browser tab icon, automatically linked via next.config</p>
              </div>
              <div>
                <p className="text-white font-medium mb-2">Colors</p>
                <p className="text-white/40">
                  <span className="inline-block w-4 h-4 rounded mr-1 align-middle" style={{background:"#635bff"}}/>
                  #635bff &nbsp;
                  <span className="inline-block w-4 h-4 rounded mr-1 align-middle" style={{background:"#00d4ff"}}/>
                  #00d4ff &nbsp;
                  <span className="inline-block w-4 h-4 rounded mr-1 align-middle" style={{background:"#0a2540"}}/>
                  #0a2540
                </p>
              </div>
              <div>
                <p className="text-white font-medium mb-2">Typography</p>
                <p className="text-white/40">Inter — "Dev" weight 700, "Stack" weight 400, -1px tracking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
