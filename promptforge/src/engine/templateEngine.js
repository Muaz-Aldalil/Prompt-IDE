import { TEMPLATES } from '../data/templates.js'

export function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) || null
}

export function listTemplates() {
  return TEMPLATES
}

export function applyTemplate(templateId) {
  const template = getTemplate(templateId)
  if (!template) return null
  return { ...template.fields }
}
