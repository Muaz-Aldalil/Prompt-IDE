const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const DEFAULT_API_KEY = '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'

export async function enhancePrompt(fields, apiKey) {
  const key = apiKey || DEFAULT_API_KEY
  const prompt = buildEnhancePrompt(fields)

  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
      'HTTP-Referer': window.location.origin,
    },
    body: JSON.stringify({
      model: 'openai/gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`OpenRouter error ${response.status}: ${err}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content || ''
}

function buildEnhancePrompt(fields) {
  return `You are an expert frontend prompt engineer. Given the following UI project requirements, generate a production-ready, comprehensive prompt that an AI coding agent (like Claude, Cursor, or Copilot) can use to build the entire application.

The prompt must include:
1. **Role** — Expert frontend engineer persona tailored to the project type
2. **Project Overview** — Project name and description
3. **Target Audience** — Who will use this
4. **Tech Stack** — All technologies and libraries required
5. **Features** — Bulleted list of required features
6. **Design Direction** — Visual style, layout, design language
7. **Engineering Constraints** — Performance, browser support, accessibility requirements
8. **Interaction & UX Rules** — Loading states, animations, error handling, accessibility
9. **Output Format** — TypeScript types, error boundaries, test coverage, README

Make it specific, detailed, and production-oriented. Use clear markdown formatting. Do NOT include any meta-commentary or explanation — output ONLY the prompt itself.

Project requirements:
${JSON.stringify(fields, null, 2)}`
}
