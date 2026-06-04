import { useRef, useEffect } from 'react'
import { EditorView, keymap, placeholder as placeholderExt } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { oneDark } from '@codemirror/theme-one-dark'
import { markdown } from '@codemirror/lang-markdown'
import { json } from '@codemirror/lang-json'
import { syntaxHighlighting, HighlightStyle } from '@codemirror/language'
import { tags } from '@lezer/highlight'

function lightTheme() {
  return [
    EditorView.theme({
      '&': { backgroundColor: '#FAFAFA', color: '#1A1A2E' },
      '.cm-gutters': { backgroundColor: '#F1F5F9', borderRight: '1px solid #E2E8F0' },
      '.cm-activeLineGutter': { backgroundColor: '#E2E8F0' },
      '.cm-activeLine': { backgroundColor: 'rgba(8, 145, 178, 0.05)' },
      '.cm-cursor': { borderLeftColor: '#0891B2' },
      '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: 'rgba(8, 145, 178, 0.15)' },
      '.cm-matchingBracket': { backgroundColor: 'rgba(8, 145, 178, 0.2)', outline: '1px solid #0891B2' },
      '&.cm-focused': { outline: 'none' },
    }),
    syntaxHighlighting(HighlightStyle.define([
      { tag: tags.keyword, color: '#7C3AED' },
      { tag: tags.comment, color: '#94A3B8', fontStyle: 'italic' },
      { tag: tags.string, color: '#059669' },
      { tag: tags.number, color: '#D97706' },
      { tag: tags.variableName, color: '#2563EB' },
      { tag: tags.function(tags.variableName), color: '#DC2626' },
      { tag: tags.typeName, color: '#0891B2' },
      { tag: tags.tagName, color: '#7C3AED' },
      { tag: tags.attributeName, color: '#D97706' },
      { tag: tags.link, color: '#0891B2', textDecoration: 'underline' },
      { tag: tags.heading, color: '#1A1A2E', fontWeight: 'bold' },
      { tag: tags.strong, fontWeight: 'bold' },
      { tag: tags.emphasis, fontStyle: 'italic' },
    ])),
  ]
}

const THEMES = { dark: oneDark, light: lightTheme() }

function createExtensions({ readOnly, placeholder: ph, lang, onChange, theme }) {
  const exts = [
    theme === 'light' ? THEMES.light : THEMES.dark,
    keymap.of([...defaultKeymap, ...historyKeymap]),
    history(),
    EditorView.lineWrapping,
  ]

  if (ph) exts.push(placeholderExt(ph))
  if (readOnly) exts.push(EditorView.editable.of(false))
  if (lang === 'json') exts.push(json())
  else exts.push(markdown())

  if (onChange) {
    exts.push(
      EditorView.updateListener.of((update) => {
        if (update.docChanged) {
          onChange(update.state.doc.toString())
        }
      })
    )
  }

  return exts
}

export default function CodeEditor({
  value = '',
  onChange,
  readOnly = false,
  lang = 'markdown',
  placeholder,
  className = '',
  theme = 'dark',
}) {
  const ref = useRef(null)
  const viewRef = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const extensions = createExtensions({ readOnly, placeholder, lang, onChange, theme })

    const state = EditorState.create({
      doc: value,
      extensions,
    })

    const view = new EditorView({
      state,
      parent: ref.current,
    })

    viewRef.current = view

    return () => {
      view.destroy()
      viewRef.current = null
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])

  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    const current = view.state.doc.toString()
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      })
    }
  }, [value])

  return <div ref={ref} className={className} />
}
