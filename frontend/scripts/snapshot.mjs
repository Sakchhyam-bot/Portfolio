// Runs before `vite build`. Saves the current public content next to the code
// so pages paint immediately and keep working when the API is asleep or not
// deployed yet. The app still fetches fresh data and replaces the snapshot.
//
// With VITE_API_URL set, the snapshot is refreshed from the live API.
// Without it (or if the API is down), the committed snapshot.json is kept.
// To refresh the committed copy from a local server:
//   VITE_API_URL=http://127.0.0.1:8000/api SNAPSHOT_LOCAL_MEDIA=1 node scripts/snapshot.mjs
import { writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const target = new URL('../src/data/snapshot.json', import.meta.url)
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env }
const api = (env.VITE_API_URL || '').replace(/\/$/, '')

async function get(path) {
  const response = await fetch(`${api}${path}`, { signal: AbortSignal.timeout(90_000) })
  if (!response.ok) throw new Error(`${path} returned ${response.status}`)
  return response.json()
}

if (!/^https?:/.test(api)) {
  console.log('snapshot: VITE_API_URL is not set, keeping the committed snapshot')
} else {
  try {
    const [site, projects, certificates] = await Promise.all([
      get('/site/'),
      get('/projects/?page_size=100'),
      get('/certificates/?page_size=100'),
    ])
    const snapshot = { site, projects: projects.results, certificates: certificates.results }
    const details = await Promise.all(projects.results.map((project) => get(`/projects/${project.slug}/`)))
    details.forEach((project) => (snapshot[`project:${project.slug}`] = project))

    let json = JSON.stringify(snapshot)
    if (env.SNAPSHOT_LOCAL_MEDIA) {
      // Point seeded uploads at the copies in public/seed so they need no server.
      json = json.replace(/"https?:\/\/[^"]*\/media\/[^"]*\/([^"/]+\.webp)"/g, '"/seed/$1"')
    }
    await writeFile(target, json)
    console.log(`snapshot: saved ${projects.results.length} projects, ${certificates.results.length} certificates`)
  } catch (error) {
    console.warn(`snapshot: API not reachable (${error.message}), keeping the committed snapshot`)
  }
}
