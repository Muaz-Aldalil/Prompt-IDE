import TemplatePanel from './TemplatePanel.jsx'

export default function Sidebar() {
  return (
    <div className="h-full flex flex-col bg-hud-sidebar">
      <div className="px-4 py-4 border-b border-hud-border relative">
        <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-hud-cyan/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-hud-cyan/10 to-transparent" />
        <h1
          className="text-sm font-bold tracking-[0.2em] text-hud-text animate-[fadeIn_0.3s_ease-out]"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          MUAZ IDE
        </h1>
        <p className="text-[10px] text-hud-text-muted mt-1 tracking-wider font-mono">
          // prompt engineering station
        </p>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <TemplatePanel />
      </div>

      <div className="px-4 py-3 border-t border-hud-border">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-hud-cyan animate-pulse shadow-[0_0_6px] shadow-hud-cyan/50" />
          <span className="text-[10px] text-hud-text-dim font-mono">v0.2.0 · SYSTEM ONLINE</span>
        </div>
      </div>
    </div>
  )
}
