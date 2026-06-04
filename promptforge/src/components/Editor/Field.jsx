import { useEditor } from '../../store/EditorContext.jsx'

export default function Field({ name, label, type = 'text', placeholder, rows, options }) {
  const { fields, setField } = useEditor()
  const value = fields[name] ?? ''

  const handleChange = (e) => {
    setField(name, e.target.value)
  }

  const baseClass =
    'hud-input w-full resize-y'

  return (
    <div className="space-y-1.5">
      <label className="hud-label flex items-center gap-2">
        <span className="text-hud-cyan-dim font-mono text-[10px]">◆</span>
        {label}
      </label>
      {type === 'combobox' && options ? (
        <div className="relative">
          <input
            type="text"
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            list={`list-${name}`}
            className={`${baseClass} min-h-[36px]`}
          />
          <datalist id={`list-${name}`}>
            {options.map((opt) => (
              <option key={opt.value} value={opt.label} />
            ))}
          </datalist>
        </div>
      ) : type === 'select' && options ? (
        <select value={value} onChange={handleChange} className={`${baseClass} min-h-[36px]`}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows={rows || 3}
          className={`${baseClass} min-h-[60px]`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={`${baseClass} min-h-[36px]`}
        />
      )}
    </div>
  )
}
