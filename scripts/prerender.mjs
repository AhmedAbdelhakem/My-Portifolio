// Renders the app to HTML at build time and puts it into dist/index.html (Vite's pre-rendering pattern:
// https://vite.dev/guide/ssr.html#pre-rendering-ssg).
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const indexPath = path.join(root, 'dist/index.html')
const serverDir = path.join(root, 'dist-ssr')

const template = fs.readFileSync(indexPath, 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('prerender: <!--app-html--> placeholder missing in dist/index.html')

const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)
const appHtml = render()
if (!appHtml.trim()) throw new Error('prerender: the app rendered empty HTML')

fs.writeFileSync(indexPath, template.replace('<!--app-html-->', appHtml))
fs.rmSync(serverDir, { recursive: true, force: true })
console.log(`prerender: wrote ${appHtml.length} characters into dist/index.html`)
