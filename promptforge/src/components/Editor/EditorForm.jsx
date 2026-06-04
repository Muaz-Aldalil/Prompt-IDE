import { useState } from 'react'
import Field from './Field.jsx'
import CodeEditor from './CodeEditor.jsx'
import LibraryBrowser from './LibraryBrowser.jsx'
import { PROJECT_TYPES, ACCESSIBILITY_LEVELS } from '../../data/templates.js'
import { useEditor } from '../../store/EditorContext.jsx'
import { useTheme } from '../../ThemeContext.jsx'

export default function EditorForm() {
  const { fields, setField } = useEditor()
  const theme = useTheme()
  const [showLibs, setShowLibs] = useState(false)

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field name="projectName" label="Project Name" placeholder="My Project" />
        <Field
          name="projectType"
          label="Project Type"
          type="combobox"
          placeholder="e.g. web-app, saas, landing..."
          options={PROJECT_TYPES}
        />
      </div>

      <div className="space-y-1.5">
        <label className="hud-label flex items-center gap-2">
          <span className="text-hud-cyan-dim font-mono text-[10px]">◆</span>
          Project Description
        </label>
        <div className="border border-hud-border rounded-sm overflow-hidden focus-within:border-hud-cyan focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.15)] transition-all">
          <CodeEditor
            value={fields.description}
            onChange={(v) => setField('description', v)}
            placeholder="Describe what you want to build..."
            className="[&_.cm-editor]:text-sm [&_.cm-editor]:min-h-[80px]"
            theme={theme}
          />
        </div>
      </div>

      <Field
        name="targetAudience"
        label="Target Audience"
        type="textarea"
        rows={2}
        placeholder="Who will use this application?"
      />
      <Field
        name="techStack"
        label="Tech Stack"
        type="textarea"
        rows={2}
        placeholder="React, TailwindCSS, TypeScript, etc."
      />
      <Field
        name="features"
        label="Features"
        type="textarea"
        rows={4}
        placeholder="List key features, one per line..."
      />
      <Field
        name="designDirection"
        label="Design Direction"
        type="textarea"
        rows={3}
        placeholder="Describe the visual style, layout, and design language"
      />
      <Field
        name="constraints"
        label="Engineering Constraints"
        type="textarea"
        rows={3}
        placeholder="Performance, browser support, deadlines..."
      />
      <Field
        name="interactionRules"
        label="Interaction & UX Rules"
        type="textarea"
        rows={3}
        placeholder="Loading states, animations, error handling..."
      />

      <div className="grid grid-cols-2 gap-4">
        <Field
          name="accessibilityLevel"
          label="Accessibility Level"
          type="select"
          options={ACCESSIBILITY_LEVELS}
        />
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={fields.rtlSupport}
              onChange={(e) => setField('rtlSupport', e.target.checked)}
              className="w-4 h-4 rounded-sm border-hud-border bg-hud-bg text-hud-cyan focus:ring-hud-cyan/30 focus:ring-offset-0"
            />
            <span className="hud-label group-hover:text-hud-text transition-colors">RTL Support</span>
          </label>
        </div>
      </div>

      <button
        onClick={() => setShowLibs((s) => !s)}
        className="hud-btn w-full text-left text-xs flex items-center gap-2 hover:shadow-[0_0_12px_rgba(34,211,238,0.05)]"
      >
        <span className="text-hud-cyan-dim font-mono">[{showLibs ? '-' : '+'}]</span>
        <span className="flex-1">Component Library Browser</span>
        <span className="text-hud-text-dim text-[10px]">{showLibs ? 'collapse' : 'expand'}</span>
      </button>

      {showLibs && <LibraryBrowser />}
    </div>
  )
}
