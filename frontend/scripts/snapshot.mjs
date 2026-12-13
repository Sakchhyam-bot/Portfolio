// Runs before `vite build`. Saves the current public content next to the code
// so the first paint never waits for the API (free hosts put idle servers to
// sleep). The app still fetches fresh data and replaces the snapshot.
import { writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const target = new URL('../src/data/snapshot.json', import.meta.url)
const api = (loadEnv('production', process.cwd(), '').VITE_API_URL || '').replace(/\/$/, '')

async function get(path) {
  const response = await fetch(`${api}${path}`, { signal: AbortSignal.timeout(90_000) })
  if (!response.ok) throw new Error(`${path} returned ${response.status}`)
  return response.json()
}

let snapshot = {}
if (!/^https?:/.test(api)) {
  console.log('snapshot: VITE_API_URL is not an absolute URL, skipping')
} else {
  try {
    const [site, projects, certificates] = await Promise.all([
      get('/site/'),
      get('/projects/?page_size=100'),
      get('/certificates/?page_size=100'),
    ])
    snapshot = { site, projects: projects.results, certificates: certificates.results }
    console.log(`snapshot: saved ${projects.results.length} projects, ${certificates.results.length} certificates`)
  } catch (error) {
    console.warn(`snapshot: API not reachable (${error.message}), building without one`)
  }
}
await writeFile(target, JSON.stringify(snapshot))
