import { useState, useRef, useEffect, useCallback } from 'react'
import { EditorProvider } from './store/EditorContext.jsx'
import Sidebar from './components/Sidebar/Sidebar.jsx'
import EditorForm from './components/Editor/EditorForm.jsx'
import PreviewPanel from './components/Preview/PreviewPanel.jsx'
import Toolbar from './components/Toolbar/Toolbar.jsx'
import { ThemeContext } from './ThemeContext.jsx'

function useThemeManager() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('muaz_ide_theme') || 'dark'
    } catch { return 'dark' /* localStorage unavailable */ }
  })

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem('muaz_ide_theme', next) } catch { /* localStorage unavailable */ }
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return [theme, toggleTheme]
}

function PanelResizer({ onMouseDown }) {
  return (
    <div
      onMouseDown={onMouseDown}
      className="w-[5px] cursor-col-resize hover:bg-hud-cyan/15 active:bg-hud-cyan/25 transition-colors duration-150 shrink-0 relative group flex items-center justify-center"
    >
      <div className="absolute inset-y-0 -left-1 -right-1" />
      <div className="w-[1px] h-8 bg-hud-border-bright/30 group-hover:bg-hud-cyan/30 transition-colors rounded-full" />
      <div className="absolute top-1/2 -translate-y-1/2 w-[2px] h-[2px] rounded-full bg-hud-cyan/0 group-hover:bg-hud-cyan/40 transition-all duration-200" />
    </div>
  )
}

function IDE({ toggleTheme }) {
  const [sidebarWidth, setSidebarWidth] = useState(220)
  const [editorWidth, setEditorWidth] = useState(420)
  const containerRef = useRef(null)
  const resizing = useRef(null)

  const handleMouseDown = useCallback((panel) => (e) => {
    e.preventDefault()
    resizing.current = panel
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!resizing.current || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left

      if (resizing.current === 'sidebar') {
        setSidebarWidth(Math.max(180, Math.min(400, x)))
      } else if (resizing.current === 'editor') {
        const sidebarW = sidebarWidth
        setEditorWidth(Math.max(320, Math.min(rect.width - sidebarW - 400, x - sidebarW)))
      }
    }

    const handleMouseUp = () => { resizing.current = null }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [sidebarWidth])

  return (
    <div ref={containerRef} className="flex h-screen w-screen overflow-hidden bg-hud-bg">
      <div style={{ width: sidebarWidth }} className="shrink-0 relative z-10 shadow-[2px_0_8px_rgba(0,0,0,0.25)]">
        <Sidebar />
      </div>

      <PanelResizer onMouseDown={handleMouseDown('sidebar')} />

      <div className="flex-1 flex flex-col min-w-0">
        <Toolbar toggleTheme={toggleTheme} />
        <div className="flex-1 flex min-h-0">
          <div style={{ width: editorWidth }} className="shrink-0 overflow-hidden border-r border-hud-border relative">
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-hud-cyan/15 to-transparent pointer-events-none" />
            <div className="h-full flex flex-col">
              <div className="px-4 py-2.5 border-b border-hud-border bg-hud-sidebar/30 shrink-0">
                <span className="text-[10px] font-semibold tracking-[0.15em] text-hud-text-muted uppercase font-mono animate-[fadeIn_0.3s_ease-out]">
                  // INPUT PARAMETERS
                </span>
              </div>
              <div className="flex-1 min-h-0">
                <EditorForm />
              </div>
            </div>
          </div>

          <PanelResizer onMouseDown={handleMouseDown('editor')} />

          <div className="flex-1 min-w-0 relative">
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-hud-cyan/15 to-transparent pointer-events-none" />
            <PreviewPanel />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [theme, toggleTheme] = useThemeManager()
  return (
    <EditorProvider>
      <ThemeContext.Provider value={theme}>
        <IDE toggleTheme={toggleTheme} />
      </ThemeContext.Provider>
    </EditorProvider>
  )
}
