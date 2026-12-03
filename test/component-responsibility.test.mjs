import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const skills = new URL('../skills/', import.meta.url)
const reference = 'references/component-responsibility.md'
const headings = [
  'Core questions',
  'Growth signals',
  'Review criterion',
  'Examples',
  'Framework specifics',
]

describe('component responsibility guidance', () => {
  it.each(['vue/vue-core', 'react/react-core'])('%s links the structured reference', (skill) => {
    const referenceFile = new URL(`${skill}/${reference}`, skills)
    const skillFile = new URL(`${skill}/SKILL.md`, skills)

    expect(existsSync(referenceFile)).toBe(true)

    const content = readFileSync(referenceFile, 'utf8')
    const skillContent = readFileSync(skillFile, 'utf8')
    const actualHeadings = Array.from(content.matchAll(/^## (.+)$/gm), ([, heading]) => heading)

    expect(skillContent).toMatch(/\[[^\]\r\n]+\]\(references\/component-responsibility\.md\)/)
    expect(actualHeadings).toEqual(headings)
  })

  it.each(['SKILL.md', 'references/component-patterns.md'])(
    'vue-architecture/%s omits retired size thresholds',
    (file) => {
      const content = readFileSync(new URL(`vue/vue-architecture/${file}`, skills), 'utf8')

      expect(content).not.toMatch(/~200 lines|~100 lines|500\+ ?(lines|LOC)/i)
    },
  )

  it('includes a responsibility check in the Vue team standards', () => {
    const file = new URL('vue/vue-architecture/references/team-standards.md', skills)
    const content = readFileSync(file, 'utf8')

    expect(content).toContain('Responsibility')
  })
})
