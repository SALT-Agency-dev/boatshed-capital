import { cookies } from 'next/headers'

// Keystatic (GitHub storage mode) sets this cookie on path "/" when an editor
// signs in at /keystatic. It holds a short-lived (~8h) GitHub user token and is
// renewed automatically whenever the editor opens /keystatic again.
const KEYSTATIC_TOKEN_COOKIE = 'keystatic-gh-access-token'

const REPO_OWNER = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER ?? 'SALT-Agency-dev'
const REPO_NAME = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_NAME ?? 'boatshed-capital'

const CACHE_MS = 5 * 60 * 1000
const cache = new Map<string, { ok: boolean; expires: number }>()

/**
 * True when the visitor is signed in to Keystatic with a GitHub account that
 * can write to the content repo. The cookie alone is never trusted: the token
 * is checked against GitHub, and the answer is cached for a few minutes.
 */
export async function isEditor(): Promise<boolean> {
  const token = (await cookies()).get(KEYSTATIC_TOKEN_COOKIE)?.value
  if (!token) return false

  const hit = cache.get(token)
  if (hit && hit.expires > Date.now()) return hit.ok

  let ok = false
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'boatshed-capital-site',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    })
    if (res.ok) {
      const repo = (await res.json()) as { permissions?: { push?: boolean } }
      ok = repo.permissions?.push === true
    }
  } catch {
    ok = false
  }

  if (cache.size > 500) cache.clear()
  cache.set(token, { ok, expires: Date.now() + CACHE_MS })
  return ok
}
