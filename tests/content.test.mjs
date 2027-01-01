// Runs after the build (npm run build ends with it): checks the prerendered page against the CV snapshot.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { derivedFigures } from '../src/content/figures.js'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const htmlPath = path.join(dist, 'index.html')
assert.ok(fs.existsSync(htmlPath), 'dist/index.html is missing: run npm run build first')

const html = fs.readFileSync(htmlPath, 'utf8')
const snapshotText = fs.readFileSync(path.join(root, 'src/content/cv-snapshot.json'), 'utf8')

const NUM = /\d[\d,.]*\d|\d/g
const tokens = (s) => new Set(s.match(NUM) ?? [])
const snapshotNumbers = tokens(snapshotText)

// Text a visitor or a link preview can see: body text plus meta content, alt and aria-label values.
const visible = [
  html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' '),
  ...[...html.matchAll(/(?:content|alt|aria-label)="([^"]*)"/g)].map((m) => m[1]),
].join(' ').replace(/&#x27;|&amp;|&quot;|#[0-9a-f]{3,8}\b/gi, ' ')

test('every number on the page is a whole number token from the CV snapshot or a derived figure', () => {
  const derived = new Set(derivedFigures.map((d) => d.value.replace('+', '')))
  // viewport and theme values in <meta>, not claims
  const ignored = new Set(['1.0', '1'])
  const missing = [...tokens(visible)].filter((n) => !snapshotNumbers.has(n) && !derived.has(n) && !ignored.has(n))
  assert.deepEqual(missing, [], `numbers not traceable to the CV: ${missing.join(', ')}`)
})

test('derived figures are sums of CV numbers', () => {
  for (const d of derivedFigures) {
    for (const p of d.parts) assert.ok(snapshotNumbers.has(p), `${d.value}: part ${p} is not in the snapshot`)
    const sum = d.parts.reduce((a, p) => a + Number(p.replace(/,/g, '')), 0)
    assert.ok(sum >= Number(d.value.replace(/[,+]/g, '')), `${d.value}: parts add up to ${sum}`)
  }
})

test('private CV content stays off the site', () => {
  for (const word of ['Military', 'IP phone', 'Issabel']) {
    assert.ok(!snapshotText.includes(word), `snapshot contains "${word}"`)
    assert.ok(!visible.includes(word), `page contains "${word}"`)
  }
})

test('page structure: one h1 and the fixed section ids', () => {
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1)
  for (const id of ['top', 'layers', 'story', 'work', 'contact']) assert.match(html, new RegExp(`id="${id}"`))
})

test('every local link and asset in the page exists in dist', () => {
  const refs = [...html.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)].map((m) => m[1]).filter((r) => r !== '/')
  assert.ok(refs.includes('/Ahmed_Abdelhakeem_Full_Stack_Developer_CV.pdf'), 'CV download link missing')
  for (const r of refs) assert.ok(fs.existsSync(path.join(dist, decodeURI(r))), `missing file for ${r}`)
})
