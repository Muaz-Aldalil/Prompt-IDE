import { useCallback, useState } from 'react'
import { useEditor } from '../../store/EditorContext.jsx'
import { enhancePrompt } from '../../engine/enhancer.js'
import CopyOverlay from './CopyOverlay.jsx'
import { useTheme } from '../../ThemeContext.jsx'

export default function Toolbar({ toggleTheme }) {
  const theme = useTheme()
  const { fields, compiled, versions, saveVersion, restoreVersion, enhancing, setEnhancing, setAiEnhancedPrompt, setShowAiEnhanced, aiEnhancedPrompt } = useEditor()
  const [error, setError] = useState(null)
  const [showCopyOverlay, setShowCopyOverlay] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(aiEnhancedPrompt || compiled)
      setShowCopyOverlay(true)
    } catch {
      // Clipboard access may be denied
    }
  }, [compiled, aiEnhancedPrompt])

  const handleExportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(fields, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fields.projectName || 'muaz-ide'}-prompt.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [fields])

  const handleExportTXT = useCallback(() => {
    const text = aiEnhancedPrompt || compiled
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fields.projectName || 'muaz-ide'}-prompt.txt`
    a.click()
    URL.revokeObjectURL(url)
  }, [compiled, aiEnhancedPrompt, fields.projectName])

  const handleEnhance = useCallback(async () => {
    setEnhancing(true)
    setError(null)
    try {
      const result = await enhancePrompt(fields)
      setAiEnhancedPrompt(result)
      setShowAiEnhanced(true)
    } catch (err) {
      setError(err.message || 'Enhance failed')
    } finally {
      setEnhancing(false)
    }
  }, [fields, setEnhancing, setAiEnhancedPrompt, setShowAiEnhanced])

  const handleShare = useCallback(() => {
    const encoded = btoa(
      encodeURIComponent(JSON.stringify({ fields, v: versions.length }))
    )
    const url = `${window.location.origin}${window.location.pathname}?prompt=${encoded}`
    navigator.clipboard.writeText(url)
  }, [fields, versions])

  return (
    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-hud-border bg-hud-sidebar/50 overflow-x-auto">
      <button onClick={handleCopy} disabled={!compiled} className="hud-btn text-[11px] flex items-center gap-1.5">
        <span className="text-sm leading-none font-mono">⎘</span>
        Copy
      </button>

      <div className="w-px h-4 bg-hud-border mx-1" />

      <button onClick={handleExportJSON} disabled={!compiled} className="hud-btn text-[11px]">
        JSON
      </button>
      <button onClick={handleExportTXT} disabled={!compiled} className="hud-btn text-[11px]">
        TXT
      </button>

      <div className="w-px h-4 bg-hud-border mx-1" />

      <button onClick={handleEnhance} disabled={!compiled || enhancing} className="hud-btn hud-btn-primary text-[11px] flex items-center gap-1.5">
        {enhancing ? (
          <>
            <span className="w-3 h-3 border-2 border-hud-bg border-t-transparent rounded-full animate-spin" />
            Generating
          </>
        ) : (
          '✦ Enhance'
        )}
      </button>

      {error && <span className="text-[11px] text-hud-error font-mono ml-1">{error}</span>}

      <div className="w-px h-4 bg-hud-border mx-1" />

      <button onClick={saveVersion} disabled={!compiled} className="hud-btn text-[11px]">
        + Save
      </button>

      {versions.length > 0 && (
        <select
          onChange={(e) => { if (e.target.value) restoreVersion(Number(e.target.value)) }}
          className="hud-input text-[11px] py-1 min-h-[28px] w-auto"
          defaultValue=""
        >
          <option value="" disabled>Versions...</option>
          {versions.map((v) => (
            <option key={v.id} value={v.id}>{v.label}</option>
          ))}
        </select>
      )}

      <div className="ml-auto flex items-center gap-1.5">
        <button
          onClick={toggleTheme}
          className="hud-btn text-[13px] w-7 h-7 flex items-center justify-center p-0 leading-none"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button onClick={handleShare} disabled={!compiled} className="hud-btn text-[11px]">
          🔗 Share
        </button>
      </div>

      {showCopyOverlay && (
        <CopyOverlay onClose={() => setShowCopyOverlay(false)} />
      )}
    </div>
  )
}
