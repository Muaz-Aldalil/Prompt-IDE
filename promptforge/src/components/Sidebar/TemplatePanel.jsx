import { useEditor } from '../../store/EditorContext.jsx'
import { listTemplates } from '../../engine/templateEngine.js'

export default function TemplatePanel() {
  const { applyTemplate } = useEditor()
  const templates = listTemplates()

  return (
    <div className="space-y-3">
      <div className="px-4">
        <span className="text-[10px] font-semibold tracking-[0.15em] text-hud-text-muted uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
          ── Templates ──
        </span>
      </div>
      <div className="space-y-1 px-2">
        {templates.map((t, i) => (
          <button
            key={t.id}
            onClick={() => applyTemplate(t.id)}
            className="group relative w-full text-left px-3 py-2.5 rounded-sm transition-all duration-200 border border-transparent hover:border-hud-cyan/20 hover:bg-hud-cyan-glow hover:shadow-[0_0_12px_rgba(34,211,238,0.06)]"
            style={{ animation: `fadeIn 0.3s ease-out ${0.05 * i}s both` }}
          >
            <div className="relative z-10">
              <div className="text-xs font-semibold text-hud-text group-hover:text-hud-cyan transition-colors flex items-center gap-2">
                <span className="text-hud-cyan-dim text-[10px] font-mono">&gt;</span>
                {t.name}
              </div>
              <div className="text-[11px] text-hud-text-muted mt-0.5 ml-3.5">
                {t.description}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
