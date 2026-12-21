import { authAvailability } from '../signInReady'
import { PasswordField } from './PasswordField'
import { screens, errors } from './screens'
import '../social/access.css'
import './login.css'

type Props = { searchParams: Promise<{mode?: string; code?: string; error?: string}> }

export default async function Login({ searchParams }: Props) {
  const [params, { ready, google }] = await Promise.all([searchParams, authAvailability()])
  const mode = params.mode && Object.hasOwn(screens, params.mode)
    ? params.mode as keyof typeof screens : params.code ? 'verify' : 'password'
  const [title, description, action] = screens[mode]
  const primary = mode === 'register' || mode === 'password'
  const needsCode = ['verify', 'confirm', 'reset'].includes(mode)
  const again = mode === 'verify' ? 'send' : mode === 'confirm' ? 'resend' : 'forgot'
  const message = params.error && Object.hasOwn(errors, params.error) ? errors[params.error] : null

  return (
    <div className="accessPanel loginPanel">
      {primary && (
        <nav aria-label="Account access">
          <a href="/login" aria-current={mode === 'password' ? 'page' : undefined}>Sign in</a>
          <a href="/login?mode=register" aria-current={mode === 'register' ? 'page' : undefined}>Create account</a>
        </nav>
      )}
      <h1>{title}</h1>
      <p>{description}</p>
      {!ready && (
        <div className="offlineNote" role="status">
          <strong>Account access is offline</strong>
          <p>You can explore the demo without entering personal details.</p>
          <a href="/#prompt">Try a campaign</a> · <a href="/social?practice=1">Try social accounts</a>
        </div>
      )}
      {ready && message && <aside role="alert">{message}</aside>}
      {ready && google && primary && (
        <form method="post" action="/api/login">
          <button className="googleSignIn" name="action" value="google">Continue with Google</button>
          <div className="loginDivider">or use email</div>
        </form>
      )}
      <form method="post" action="/api/login" key={mode}>
        <fieldset disabled={!ready}>
          <input type="hidden" name="action" value={mode} />
          <label>Email address
            <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          </label>
          {needsCode && <label>One-time code
            <input name="token" autoComplete="one-time-code" inputMode="numeric" required
              pattern="[0-9]{6,10}" minLength={6} maxLength={10} />
          </label>}
          {(primary || mode === 'reset') && <PasswordField creating={mode !== 'password'} />}
          {mode === 'password' && <a href="/login?mode=forgot">Forgot password?</a>}
          <button type="submit">{action} →</button>
        </fieldset>
      </form>
      <div className="accessLinks">
        {needsCode && <a href={'/login?mode=' + again}>Request another code</a>}
        {primary ? <a href="/login?mode=send">Use an email code instead</a> : <a href="/login">Back to sign in</a>}
        {!ready && <a href={'/login?mode=' + mode}>Retry connection</a>}
      </div>
    </div>
  )
}
