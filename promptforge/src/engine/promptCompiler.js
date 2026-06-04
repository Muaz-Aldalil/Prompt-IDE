import { LIBRARY_CATEGORIES } from '../data/libraries.js'

function getLibraryNames(selectedIds) {
  if (!selectedIds || selectedIds.length === 0) return ''
  const allLibs = LIBRARY_CATEGORIES.flatMap((c) => c.libraries)
  return selectedIds
    .map((id) => allLibs.find((l) => l.id === id))
    .filter(Boolean)
    .map((l) => l.name)
    .join(', ')
}

const SECTIONS = {
  role: (fields) =>
    `You are an expert frontend engineer specializing in building production-grade ${fields.projectType === 'saas' ? 'SaaS applications' : fields.projectType === 'dashboard' ? 'data dashboards' : fields.projectType === 'portfolio' ? 'portfolio websites' : fields.projectType === 'landing' ? 'landing pages' : 'web applications'}.`,

  project: (fields) => {
    const lines = [`## Project: ${fields.projectName || 'Untitled Project'}`]
    if (fields.description) lines.push(fields.description)
    return lines.join('\n')
  },

  targetAudience: (fields) => {
    if (!fields.targetAudience) return null
    return `## Target Audience\n${fields.targetAudience}`
  },

  techStack: (fields, libs) => {
    const libNames = getLibraryNames(libs)
    const userStack = fields.techStack || ''
    const parts = []
    if (userStack) parts.push(userStack)
    if (libNames) parts.push(`Component libraries: ${libNames}`)
    if (parts.length === 0) return null
    return `## Tech Stack\n${parts.join('\n')}`
  },

  features: (fields) => {
    if (!fields.features) return null
    const items = fields.features
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean)
      .map((f) => `- ${f}`)
    return `## Features\n${items.join('\n')}`
  },

  designDirection: (fields) => {
    if (!fields.designDirection) return null
    return `## Design Direction\n${fields.designDirection}`
  },

  constraints: (fields) => {
    if (!fields.constraints) return null
    const items = fields.constraints
      .split('\n')
      .map((c) => c.trim())
      .filter(Boolean)
      .map((c) => `- ${c}`)
    return `## Engineering Constraints\n${items.join('\n')}`
  },

  interactionRules: (fields) => {
    if (!fields.interactionRules) return null
    const items = fields.interactionRules
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => `- ${r}`)
    return `## Interaction & UX Rules\n${items.join('\n')}`
  },

  accessibility: (fields) => {
    if (fields.accessibilityLevel === 'none') return null
    const level = fields.accessibilityLevel === 'aaa' ? 'WCAG 2.1 AAA' : 'WCAG 2.1 AA'
    const lines = [`## Accessibility\nComply with ${level} standards.`]
    if (fields.rtlSupport) {
      lines.push('Support RTL (right-to-left) layout for Arabic/Hebrew locales.')
    }
    return lines.join('\n')
  },

  outputFormat: () =>
    `## Output Format\nGenerate production-ready code with proper TypeScript types, error boundaries, loading states, and comprehensive test coverage. Include a README with setup instructions.`,
}

export function compilePrompt(fields, selectedLibraries) {
  const parts = Object.values(SECTIONS)
    .map((fn) => fn(fields, selectedLibraries))
    .filter(Boolean)
  return parts.join('\n\n')
}
