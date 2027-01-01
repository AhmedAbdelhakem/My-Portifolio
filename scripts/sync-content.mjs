// Local only: copies the CV facts the site uses into the repo. Run: npm run sync
// Reads portfolio.json (CV_DATA) and the Full-Stack CV PDF (CV_PDF); both live outside git.
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dataPath = process.env.CV_DATA || path.resolve(root, '../02-portfolio/portfolio.json')
const pdfName = 'Ahmed_Abdelhakeem_Full_Stack_Developer_CV.pdf'
const pdfPath = process.env.CV_PDF || path.resolve(root, '../03-cv', pdfName)

for (const f of [dataPath, pdfPath]) {
  if (!fs.existsSync(f)) {
    console.error(`sync: missing ${f}`)
    process.exit(1)
  }
}

const cv = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const SITE = ['m', 'f'] // Mobile and Full-Stack CV variants; never 'i' (IT Support)
const onSite = (x) => !x.v || x.v.some((v) => SITE.includes(v))
const bullets = (list = []) => list.filter(onSite).map((b) => b.t)

// Allow-list: only these fields leave portfolio.json. The military entry has no company, so it never matches.
const snapshot = {
  person: cv.person,
  variants: Object.fromEntries(SITE.map((v) => [v, { headline: cv.variants[v].headline, summary: cv.variants[v].summary, skills: cv.variants[v].skills }])),
  experience: cv.experience
    .filter((e) => e.company === 'INSITE OOH')
    .map((e) => ({
      title: e.title,
      company: e.company,
      period: e.period,
      projects: e.projects.filter(onSite).map((p) => ({ name: p.name, meta: p.meta, bullets: bullets(p.bullets) })),
    })),
  freelance: cv.freelance.filter(onSite).map((p) => ({ name: p.name, meta: p.meta, bullets: bullets(p.bullets) })),
  personal: cv.personal.filter(onSite).map(({ name, stack, t, link }) => ({ name, stack, t, link })),
  education: cv.education,
  languages: cv.languages,
  site_facts: cv.site_facts,
}

const out = path.resolve(root, 'src/content/cv-snapshot.json')
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, JSON.stringify(snapshot, null, 2) + '\n')
fs.mkdirSync(path.resolve(root, 'public'), { recursive: true })
fs.copyFileSync(pdfPath, path.resolve(root, 'public', pdfName))
console.log(`sync: wrote ${path.relative(root, out)} and public/${pdfName}`)
