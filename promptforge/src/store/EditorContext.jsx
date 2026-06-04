import { createContext, useContext, useReducer, useEffect, useCallback, useState } from 'react'
import { compilePrompt } from '../engine/promptCompiler.js'
import { calculateScore } from '../engine/validator.js'
import { TEMPLATES } from '../data/templates.js'
import { LIBRARY_CATEGORIES } from '../data/libraries.js'

const STORAGE_KEY = 'muaz_ide_state'

function getInitialFields() {
  return { ...TEMPLATES[0].fields }
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        fields: { ...getInitialFields(), ...parsed.fields },
        versions: parsed.versions || [],
        currentVersion: parsed.currentVersion || 0,
        selectedLibraries: parsed.selectedLibraries || [],
      }
    }
  } catch {
    // Corrupted localStorage, start fresh
  }
  return { fields: getInitialFields(), versions: [], currentVersion: 0, selectedLibraries: [] }
}

function saveState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        fields: state.fields,
        versions: state.versions,
        currentVersion: state.currentVersion,
        selectedLibraries: state.selectedLibraries,
      })
    )
  } catch {
    // localStorage may be full or disabled
  }
}

const EditorContext = createContext(null)

function editorReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD': {
      const newFields = { ...state.fields, [action.key]: action.value }
      return { ...state, fields: newFields }
    }
    case 'SET_FIELDS': {
      return { ...state, fields: { ...state.fields, ...action.payload } }
    }
    case 'APPLY_TEMPLATE': {
      const template = TEMPLATES.find((t) => t.id === action.templateId)
      if (!template) return state
      return { ...state, fields: { ...template.fields } }
    }
    case 'SAVE_VERSION': {
      const version = {
        id: state.versions.length + 1,
        label: `v${state.versions.length + 1}`,
        fields: { ...state.fields },
        timestamp: Date.now(),
      }
      return { ...state, versions: [...state.versions, version], currentVersion: state.versions.length + 1 }
    }
    case 'RESTORE_VERSION': {
      const version = state.versions.find((v) => v.id === action.versionId)
      if (!version) return state
      return { ...state, fields: { ...version.fields } }
    }
    case 'TOGGLE_LIBRARY': {
      const libs = state.selectedLibraries.includes(action.id)
        ? state.selectedLibraries.filter((l) => l !== action.id)
        : [...state.selectedLibraries, action.id]
      return { ...state, selectedLibraries: libs }
    }
    default:
      return state
  }
}

export function EditorProvider({ children }) {
  const [state, dispatch] = useReducer(editorReducer, null, loadState)
  const [enhancing, setEnhancing] = useState(false)
  const [aiEnhancedPrompt, setAiEnhancedPrompt] = useState(null)
  const [showAiEnhanced, setShowAiEnhanced] = useState(false)

  useEffect(() => {
    saveState(state)
  }, [state])

  const compiled = compilePrompt(state.fields, state.selectedLibraries)
  const quality = calculateScore(state.fields)

  const setField = useCallback((key, value) => {
    dispatch({ type: 'SET_FIELD', key, value })
  }, [])

  const setFields = useCallback((payload) => {
    dispatch({ type: 'SET_FIELDS', payload })
  }, [])

  const applyTemplate = useCallback((templateId) => {
    dispatch({ type: 'APPLY_TEMPLATE', templateId })
  }, [])

  const saveVersion = useCallback(() => {
    dispatch({ type: 'SAVE_VERSION' })
  }, [])

  const restoreVersion = useCallback((versionId) => {
    dispatch({ type: 'RESTORE_VERSION', versionId })
  }, [])

  const toggleLibrary = useCallback((id) => {
    dispatch({ type: 'TOGGLE_LIBRARY', id })
  }, [])

  const selectAllCategory = useCallback((catId) => {
    const cat = LIBRARY_CATEGORIES.find((c) => c.id === catId)
    if (!cat) return
    for (const lib of cat.libraries) {
      if (!state.selectedLibraries.includes(lib.id)) {
        dispatch({ type: 'TOGGLE_LIBRARY', id: lib.id })
      }
    }
  }, [state.selectedLibraries])

  const clearCategory = useCallback((catId) => {
    const cat = LIBRARY_CATEGORIES.find((c) => c.id === catId)
    if (!cat) return
    for (const lib of cat.libraries) {
      if (state.selectedLibraries.includes(lib.id)) {
        dispatch({ type: 'TOGGLE_LIBRARY', id: lib.id })
      }
    }
  }, [state.selectedLibraries])

  return (
    <EditorContext.Provider
      value={{
        fields: state.fields,
        compiled,
        quality,
        versions: state.versions,
        currentVersion: state.currentVersion,
        selectedLibraries: state.selectedLibraries,
        enhancing,
        setEnhancing,
        aiEnhancedPrompt,
        setAiEnhancedPrompt,
        showAiEnhanced,
        setShowAiEnhanced,
        setField,
        setFields,
        applyTemplate,
        saveVersion,
        restoreVersion,
        toggleLibrary,
        selectAllCategory,
        clearCategory,
      }}
    >
      {children}
    </EditorContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useEditor() {
  const ctx = useContext(EditorContext)
  if (!ctx) throw new Error('useEditor must be used within EditorProvider')
  return ctx
}
