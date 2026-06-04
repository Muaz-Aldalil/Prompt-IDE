import { useEditor } from '../../store/EditorContext.jsx'
import { LIBRARY_CATEGORIES } from '../../data/libraries.js'

export default function LibraryBrowser() {
  const { selectedLibraries, toggleLibrary, selectAllCategory, clearCategory } = useEditor()

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-[0.15em] text-hud-text-muted uppercase font-mono">
          ── LIBRARY REGISTRY [{selectedLibraries.length}] ──
        </span>
      </div>

      {LIBRARY_CATEGORIES.map((cat) => {
        const catSelected = cat.libraries.filter((l) => selectedLibraries.includes(l.id))
        const allSelected = catSelected.length === cat.libraries.length

        return (
          <div key={cat.id} className="border border-hud-border rounded-sm overflow-hidden">
            <button
              onClick={() => (allSelected ? clearCategory(cat.id) : selectAllCategory(cat.id))}
              className="w-full flex items-center justify-between px-3 py-2 text-[11px] font-semibold text-hud-text hover:bg-hud-cyan-glow transition-colors bg-hud-surface/50 font-mono"
            >
              <span className="flex items-center gap-2">
                <span className="text-hud-cyan-dim">[{catSelected.length}/{cat.libraries.length}]</span>
                {cat.label}
              </span>
              <span className="text-hud-text-dim text-[10px]">{allSelected ? '[-]' : '[+]'}</span>
            </button>
            <div className="grid grid-cols-1 gap-px bg-hud-border">
              {cat.libraries.map((lib) => {
                const checked = selectedLibraries.includes(lib.id)
                return (
                  <label
                    key={lib.id}
                    className={`flex items-center gap-2.5 px-3 py-1.5 text-[11px] cursor-pointer transition-colors ${
                      checked ? 'bg-hud-cyan-glow/50 text-hud-text' : 'bg-hud-bg text-hud-text-muted hover:text-hud-text'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleLibrary(lib.id)}
                      className="w-3.5 h-3.5 rounded-sm border-hud-border bg-hud-surface text-hud-cyan focus:ring-hud-cyan/30"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="font-medium">{lib.name}</span>
                      <span className="ml-1.5 text-hud-text-dim text-[10px]">{lib.description}</span>
                    </div>
                  </label>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
