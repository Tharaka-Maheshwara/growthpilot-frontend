export async function signInReady(): Promise<boolean> {
  const base = process.env.API_BASE_URL || 'http://127.0.0.1:3221'
  try {
    const response = await fetch(base + '/api/health', {
      cache: 'no-store',
      signal: AbortSignal.timeout(3500),
    })
    return response.ok && (await response.json()).ready === true
  } catch {
    return false
  }
}
