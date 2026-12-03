import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'

const outputDir = resolve('dist')
const html = readFileSync(resolve(outputDir, 'index.html'), 'utf8')
const stylesheets = [...html.matchAll(/href="([^"?]+\.css)"/g)].map((match) => match[1])

test('production HTML loads a stylesheet', () => {
  assert.ok(stylesheets.length > 0)
})

for (const stylesheet of stylesheets) {
  const css = readFileSync(resolve(outputDir, stylesheet), 'utf8')

  test(`${stylesheet}: responsive rules work without media range syntax`, () => {
    // Older Android browser engines discard these queries, leaving desktop layout on phones.
    const queries = [...css.matchAll(/@media\s*([^{}]+)\{/g)].map((match) => match[1])
    const unsupported = queries.filter((query) => /[<>]/.test(query))
    assert.deepEqual(unsupported, [], 'Use min-width/max-width in shipped CSS for older Android engines')
    assert.match(css, /@media\s*\(max-width:\s*650px\)/, 'The phone breakpoint must survive minification')
  })
}
