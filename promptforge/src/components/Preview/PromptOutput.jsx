import CodeEditor from '../Editor/CodeEditor.jsx'

export default function PromptOutput({ compiled, className = '', theme = 'dark' }) {
  if (!compiled) {
    return (
      <div className={`flex items-center justify-center h-full text-editor-text-muted ${className}`}>
        <p className="text-sm">Fill in the editor fields to generate your prompt</p>
      </div>
    )
  }

  return (
    <CodeEditor
      value={compiled}
      readOnly
      lang="markdown"
      className={className}
      theme={theme}
    />
  )
}
