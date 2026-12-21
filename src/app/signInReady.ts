export async function authAvailability() {
  const base = process.env.API_BASE_URL || 'http://127.0.0.1:3221'
  try {
    const response = await fetch(base + '/api/health', {
      cache: 'no-store',
      signal: AbortSignal.timeout(3500),
    })
    if (response.ok) {
      const result = await response.json()
      return { ready: result.ready === true, google: result.google === true }
    }
  } catch {
    // The public preview remains available when the private API is offline.
  }
  return { ready: false, google: false }
}

export async function signInReady() {
  return (await authAvailability()).ready
}
