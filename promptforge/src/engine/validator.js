const CHECKS = [
  {
    key: 'description',
    label: 'Project description',
    weight: 25,
    test: (f) => f.description && f.description.length >= 20,
    warning: 'Add a detailed project description (at least 20 characters)',
  },
  {
    key: 'targetAudience',
    label: 'Target audience',
    weight: 15,
    test: (f) => !!f.targetAudience,
    warning: 'No target audience defined — prompts with audience context produce better results',
  },
  {
    key: 'techStack',
    label: 'Tech stack',
    weight: 15,
    test: (f) => !!f.techStack,
    warning: 'No tech stack specified',
  },
  {
    key: 'features',
    label: 'Features list',
    weight: 20,
    test: (f) => !!f.features,
    warning: 'No features defined',
  },
  {
    key: 'designDirection',
    label: 'Design direction',
    weight: 10,
    test: (f) => !!f.designDirection,
    warning: 'No design direction specified',
  },
  {
    key: 'constraints',
    label: 'Engineering constraints',
    weight: 10,
    test: (f) => !!f.constraints,
    warning: 'No engineering constraints defined',
  },
  {
    key: 'interactionRules',
    label: 'Interaction rules',
    weight: 10,
    test: (f) => !!f.interactionRules,
    warning: 'No interaction rules defined',
  },
  {
    key: 'accessibility',
    label: 'Accessibility level',
    weight: 5,
    test: (f) => f.accessibilityLevel !== 'none',
    warning: 'No accessibility level specified',
  },
]

export function calculateScore(fields) {
  let score = 0
  const warnings = []

  for (const check of CHECKS) {
    if (check.test(fields)) {
      score += check.weight
    } else {
      warnings.push(check.warning)
    }
  }

  return { score, warnings, maxScore: 100 }
}
