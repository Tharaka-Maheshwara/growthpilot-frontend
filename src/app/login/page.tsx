import { signInReady } from '../signInReady'
import '../social/access.css'

export const dynamic = 'force-dynamic'

type LoginProps = { searchParams: Promise<{ code?: string; error?: string }> }

export default async function Login({ searchParams }: LoginProps) {
  const [{ code, error }, ready] = await Promise.all([searchParams, signInReady()])

  if (!ready) {
    return (
      <div className="accessPanel">
        <span className="accessBadge">Preview available</span>
        <h1>Explore GrowthPilot</h1>
        <p>Sign-in is unavailable right now. You can still try planning a campaign or managing sample accounts. No login details are needed.</p>
        <a className="accessAction" href="/#prompt">Plan a sample campaign →</a>
        <a className="practiceLink" href="/social?practice=1">Try social accounts</a>
        <div className="accessLinks">
          <a href="/login">Retry sign-in</a>
          <a href="/">Back to home</a>
        </div>
      </div>
    )
  }

  return (
    <div className="accessPanel">
      <span className="accessBadge">{code ? 'Step 2 of 2' : 'Step 1 of 2'}</span>
      <h1>{code ? 'Check your inbox' : 'Sign in to GrowthPilot'}</h1>
      <p>{code ? 'Enter the same email address and the one-time code we sent you.' :
        'We’ll email you a one-time code. No password needed.'}</p>
      {error && <aside role="alert">We couldn’t sign you in. Check your details or request a new code.</aside>}
      <form method="post" action="/api/login">
        <label>Email address
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </label>
        {code && <label>One-time code
          <input name="token" autoComplete="one-time-code" inputMode="numeric" required maxLength={12} />
        </label>}
        <button>{code ? 'Open my workspace →' : 'Email me a code →'}</button>
      </form>
      {code ? <a href="/login">Request another code</a> : <a href="/social?practice=1">Try sample accounts first</a>}
    </div>
  )
}
