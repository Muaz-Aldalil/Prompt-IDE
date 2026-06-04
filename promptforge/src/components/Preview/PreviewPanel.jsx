import { useState } from 'react'
import { useEditor } from '../../store/EditorContext.jsx'
import PromptOutput from './PromptOutput.jsx'
import { useTheme } from '../../ThemeContext.jsx'

export default function PreviewPanel() {
  const theme = useTheme()
  const { compiled, quality, aiEnhancedPrompt, showAiEnhanced, setShowAiEnhanced } = useEditor()
  const [showScore, setShowScore] = useState(true)

  const displayPrompt = showAiEnhanced && aiEnhancedPrompt ? aiEnhancedPrompt : compiled
  const isAiView = showAiEnhanced && aiEnhancedPrompt

  const scoreColor =
    quality.score >= 80 ? 'text-hud-success' : quality.score >= 50 ? 'text-hud-warning' : 'text-hud-error'

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-hud-border bg-hud-sidebar/50 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-semibold tracking-[0.15em] text-hud-text-muted uppercase font-mono">
            {isAiView ? '// AI ENHANCED OUTPUT' : '// COMPILED OUTPUT'}
          </span>
          {isAiView && (
            <span className="text-[10px] px-1.5 py-0.5 font-mono text-hud-cyan border border-hud-cyan/30 bg-hud-cyan-glow rounded-sm">
              AI
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {isAiView ? (
            <button onClick={() => setShowAiEnhanced(false)} className="text-[11px] text-hud-text-muted hover:text-hud-cyan transition-colors font-mono">
              &lt; compiled
            </button>
          ) : aiEnhancedPrompt ? (
            <button onClick={() => setShowAiEnhanced(true)} className="text-[11px] text-hud-cyan hover:text-hud-cyan transition-colors font-mono">
              ai-enhanced &gt;
            </button>
          ) : null}
          <button
            onClick={() => setShowScore((s) => !s)}
            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm border ${scoreColor} bg-hud-bg border-hud-border hover:border-hud-cyan/50 transition-colors`}
          >
            SCORE {quality.score}
          </button>
        </div>
      </div>

      {showScore && quality.warnings.length > 0 && (
        <div className="px-4 py-2 bg-hud-bg border-b border-hud-border space-y-1 shrink-0">
          {quality.warnings.map((w, i) => (
            <p key={i} className="text-[11px] text-hud-warning flex items-start gap-2 font-mono">
              <span className="mt-0.5 shrink-0 text-hud-warning/60">⚠</span>
              <span>{w}</span>
            </p>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-auto [&_.cm-editor]:h-full [&_.cm-scroller]:overflow-auto">
        <PromptOutput compiled={displayPrompt} theme={theme} />
      </div>
    </div>
  )
}
