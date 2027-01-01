// Words written for the site. Every number here must also be in cv-snapshot.json (or in figures.js);
// tests/content.test.mjs fails the build otherwise.
import { derivedFigures } from './figures.js'

const testsTotal = derivedFigures.find((d) => d.label === 'tests total').value

export const person = {
  name: 'Ahmed Abdelhakeem',
  first: 'Ahmed',
  last: 'Abdelhakeem',
  email: 'ahmedabdelhakem199@gmail.com',
  phone: '+20 110 474 2253',
  whatsapp: 'https://wa.me/201104742253',
  linkedin: 'https://www.linkedin.com/in/ahmed-abdelhakeem-5147aa1b6',
  github: 'https://github.com/AhmedAbdelhakem',
  cv: '/Ahmed_Abdelhakeem_Full_Stack_Developer_CV.pdf',
}

export const hero = {
  intro:
    'Full-stack developer in Cairo. I build every layer of a product myself: the phone app, the interface, the API, the database and the cloud it runs on.',
}

// The one list of layers. The stack, the layer list and every glyph read it and refer to layers by id.
export const layers = [
  { id: 'phone', name: 'Phone', tools: 'Flutter, Dart, Riverpod, Drift/SQLite, Swift and Kotlin platform channels, Firebase' },
  { id: 'interface', name: 'Interface', tools: 'React 19, TypeScript, Next.js, Inertia, Livewire, Tailwind CSS, shadcn/ui' },
  { id: 'api', name: 'API', tools: 'Laravel 13, PHP 8.4, Node.js, Express, REST, webhooks, queues, Socket.IO' },
  { id: 'database', name: 'Database', tools: 'PostgreSQL/PostGIS, MySQL, SQLite, Prisma; indexing and query tuning' },
  { id: 'cloud', name: 'Cloud', tools: 'Docker, GitHub Actions, Cloudflare R2, Vercel, Render, Laravel Forge' },
]

export const numbers = [
  { value: '1,754', label: 'commits in 2025 and 2026, across all my repositories (GitHub)' },
  { value: '91', label: 'pull requests merged in 2026 (GitHub)' },
  { value: testsTotal, label: 'automated tests across my four products' },
  { value: '2.5', label: 'years of professional experience' },
]

export const story = [
  {
    year: '2023',
    title: 'Screens',
    text: 'I joined INSITE OOH, an outdoor-advertising company in Cairo, building Flutter screens and responsive web pages for its products.',
    added: 'Layer added: interface',
    layerIds: ['interface'],
  },
  {
    year: '2025',
    title: 'A real app in the field',
    text: 'I became the sole developer of the company’s field app and grew it from a Google Drive uploader into an offline-first camera tool, with native Swift and Kotlin code.',
    added: 'Layers added: phone, cloud',
    layerIds: ['interface', 'phone', 'cloud'],
  },
  {
    year: '2026',
    title: 'Every layer',
    text: 'The photos needed a home, so I built the Laravel and React platform behind the app, then a ticket system in 17 days and Mychat for a client. I work with AI agents inside a spec, plan, test and review process.',
    added: 'Layers added: API, database',
    layerIds: ['interface', 'phone', 'cloud', 'api', 'database'],
  },
]

export const products = [
  {
    title: 'Field photography app',
    meta: 'Flutter · iOS and Android · INSITE OOH · 2025–2026',
    text: 'An offline-first camera app. Every photo carries its GPS position and compass heading, and it keeps uploading after hours without signal.',
    stat: '21 → 2,200+',
    statLabel: 'automated tests in six months',
    layerIds: ['phone', 'api', 'cloud'],
  },
  {
    title: 'Field media and AI review platform',
    meta: 'Laravel · React · INSITE OOH · 2026',
    text: 'Receives the app’s photos, runs an AI recognition service on them, and lets reviewers approve them road by road on a map.',
    stat: '83,563',
    statLabel: 'photos received in November 2026',
    layerIds: ['interface', 'api', 'database', 'cloud'],
  },
  {
    title: 'Mychat',
    meta: 'Laravel · React · Node.js · freelance, for MyLink EGY · 2026',
    text: 'A multi-tenant WhatsApp campaign platform: Excel/CSV import, scheduling and retries, and delivery and read tracking for every recipient.',
    stat: '261',
    statLabel: 'automated tests',
    layerIds: ['interface', 'api', 'database', 'cloud'],
    href: 'https://mychat.mylinkegy.com/',
    linkLabel: 'mychat.mylinkegy.com',
  },
  {
    title: 'Screen maintenance system',
    meta: 'Flutter · Next.js · Prisma · INSITE OOH · 2026',
    text: 'Tickets for digital billboard screens: an Arabic-first technician app, an admin dashboard, live updates over Socket.IO and push notifications.',
    stat: '17 days',
    statLabel: 'to build it alone, with 424 automated tests',
    layerIds: ['phone', 'interface', 'api', 'database'],
  },
]

export const moreWork = [
  { name: 'Company news website, version 3', stack: 'Laravel Livewire · Tailwind CSS' },
  { name: 'Interactive 2D/3D billboard map', stack: 'MapLibre · Leaflet.js · model-viewer' },
  { name: 'Salary & Expense Tracker', stack: 'Flutter · Bloc · Hive', href: 'https://github.com/AhmedAbdelhakem/Salary-expense-tracker' },
  { name: 'Newsletter Builder', stack: 'React · Editor.js · Node.js' },
  { name: 'Chart Designer', stack: 'Next.js · TypeScript · Zustand · visx' },
  { name: 'AI Video Upscaler for Windows', stack: 'Python · Real-ESRGAN · FFmpeg' },
]

export const timeline = [
  'Flutter & Frontend Developer, INSITE OOH · Mar 2025 – Present',
  'Freelance: Mychat for MyLink EGY · Oct – Nov 2026',
  'Flutter & Frontend Developer, INSITE OOH · Mar 2023 – Dec 2023',
  'B.Sc. Computer Science, Higher Technological Institute · 2023',
]
