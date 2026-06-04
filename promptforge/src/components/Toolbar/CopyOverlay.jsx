const AI_TOOLS = [
  {
    name: 'ChatGPT',
    url: 'https://chat.openai.com',
    tag: 'GPT-4o',
    color: 'from-[#10a37f] to-[#0d8c6d]',
    glow: 'shadow-emerald-500/30',
  },
  {
    name: 'Claude',
    url: 'https://claude.ai',
    tag: 'Sonnet',
    color: 'from-[#d97706] to-[#b45309]',
    glow: 'shadow-amber-500/30',
  },
  {
    name: 'Cursor',
    url: 'https://cursor.com',
    tag: 'Agent',
    color: 'from-[#7c3aed] to-[#6d28d9]',
    glow: 'shadow-violet-500/30',
  },
  {
    name: 'Kimi',
    url: 'https://kimi.moonshot.cn',
    tag: 'Long Context',
    color: 'from-[#2563eb] to-[#1d4ed8]',
    glow: 'shadow-blue-500/30',
  },
  {
    name: 'v0',
    url: 'https://v0.dev',
    tag: 'UI Gen',
    color: 'from-[#ec4899] to-[#db2777]',
    glow: 'shadow-pink-500/30',
  },
]

export default function CopyOverlay({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="absolute inset-0"
        style={{ background: 'var(--overlay-card-bg, rgba(11,11,16,0.95))' }}
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
          color: 'var(--overlay-text, #F8FAFC)',
        }} />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-[100px]" />
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg animate-[slideUp_0.4s_cubic-bezier(0.16,1,0.3,1)]"
      >
        <div
          className="relative backdrop-blur-xl border rounded-2xl overflow-hidden shadow-2xl"
          style={{
            background: 'var(--overlay-bg, rgba(11,11,16,0.9))',
            borderColor: 'var(--overlay-border, rgba(255,255,255,0.1))',
            color: 'var(--overlay-text, #FFFFFF)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

          <div
            className="px-6 pt-6 pb-4 border-b"
            style={{ borderColor: 'var(--overlay-border, rgba(255,255,255,0.05))' }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full transition-all duration-200 text-xs"
              style={{
                background: 'var(--overlay-close-bg, rgba(255,255,255,0.05))',
                color: 'var(--overlay-close-text, rgba(255,255,255,0.4))',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--overlay-close-hover, rgba(255,255,255,0.1))'
                e.currentTarget.style.color = 'var(--overlay-close-hover-text, rgba(255,255,255,0.7))'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--overlay-close-bg, rgba(255,255,255,0.05))'
                e.currentTarget.style.color = 'var(--overlay-close-text, rgba(255,255,255,0.4))'
              }}
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3">
                  <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-75" />
                  <div className="absolute inset-0 bg-emerald-500 rounded-full" />
                </div>
              </div>
              <div>
                <h2 className="text-sm font-bold tracking-wider" style={{ fontFamily: "'Orbitron', sans-serif", color: 'var(--overlay-text, #FFFFFF)' }}>
                  PROMPT CAPTURED
                </h2>
                <p className="text-xs mt-0.5" style={{ color: 'var(--overlay-text-dim, rgba(255,255,255,0.4))', fontFamily: "'Exo 2', sans-serif" }}>
                  Select your launch destination
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[10px] tracking-wider uppercase" style={{ color: 'var(--overlay-text-dim, rgba(255,255,255,0.3))', fontFamily: "'Orbitron', sans-serif" }}>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Ready in clipboard</span>
              <span className="opacity-30">·</span>
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
          </div>

          <div className="p-4 space-y-2.5">
            {AI_TOOLS.map((tool, i) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'var(--overlay-card-bg, rgba(255,255,255,0.03))',
                  borderColor: 'var(--overlay-card-border, rgba(255,255,255,0.06))',
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  animation: `slideUp 0.4s cubic-bezier(0.16,1,0.3,1) ${0.05 * i}s both`,
                }}
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${tool.color}`} />

                <div className="relative flex items-center gap-4 px-4 py-3.5">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center text-white text-xs font-bold shadow-lg ${tool.glow} group-hover:scale-110 transition-transform duration-300`}>
                    {tool.name[0]}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold transition-colors" style={{ color: 'var(--overlay-text, #FFFFFF)' }}>
                        {tool.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-mono" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--overlay-text-dim, rgba(255,255,255,0.5))' }}>
                        {tool.tag}
                      </span>
                    </div>
                    <div className="text-xs mt-0.5 transition-colors" style={{ color: 'var(--overlay-text-dim, rgba(255,255,255,0.4))' }}>
                      Paste your prompt and build
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-[-10deg]" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <svg className="w-4 h-4 transition-colors" style={{ color: 'var(--overlay-text-dim, rgba(255,255,255,0.4))' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div
            className="px-6 py-3 border-t text-center"
            style={{
              background: 'rgba(255,255,255,0.02)',
              borderColor: 'var(--overlay-border, rgba(255,255,255,0.05))',
            }}
          >
            <p className="text-[10px] tracking-wider" style={{ color: 'var(--overlay-text-dim, rgba(255,255,255,0.2))', fontFamily: "'Orbitron', sans-serif" }}>
              PASTE · BUILD · DEPLOY
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}