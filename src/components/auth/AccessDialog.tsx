'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { BusinessFields, ContactPreferences } from './BusinessFields'
import './access-dialog.css'

type Mode = 'signin' | 'register' | 'verify'

export function AccessDialog() {
  const [open, setOpen] = useState<'signin' | 'register' | null>(null)

  useEffect(() => {
    const url = new URL(window.location.href)
    const access = url.searchParams.get('access')
    if (access !== 'signin' && access !== 'register') return

    setOpen(access)
    url.searchParams.delete('access')
    window.history.replaceState(window.history.state, '', url)
  }, [])
  return (
    <>
      <a
        className="yellow"
        href="/?access=signin"
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return
          event.preventDefault()
          setOpen('signin')
        }}
      >
        Sign in →
      </a>
      {open && createPortal(<EmailDialog initialMode={open} dismiss={() => setOpen(null)} />, document.body)}
    </>
  )
}

function EmailDialog({
  initialMode,
  dismiss,
}: {
  initialMode: 'signin' | 'register'
  dismiss: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [mode, setMode] = useState<Mode>(initialMode)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [joining, setJoining] = useState(false)
  const register = mode === 'register'
  const verifying = mode === 'verify'

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    const root = dialog.current
    if (!root) return
    root.scrollTop = 0
    root
      .querySelector<HTMLInputElement>(mode === 'verify' ? 'input[name=token]' : 'input:enabled')
      ?.focus({ preventScroll: true })
  }, [mode])

  function change(next: Mode) {
    setMode(next)
    setMessage('')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const body = new URLSearchParams({ action: mode })
    new FormData(event.currentTarget).forEach((value, key) => {
      if (!verifying || key === 'email' || key === 'token') body.set(key, String(value))
    })
    setBusy(true)
    setMessage('')
    try {
      const health = await fetch('/api/health', { cache: 'no-store', signal: AbortSignal.timeout(5000) })
      if (!health.ok || !(await health.json()).ready) {
        setMessage('Account access is unavailable. Please try again later.')
        return
      }
      const response = await fetch('/api/access', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(20000),
      })
      const { step } = await response.json()
      if (!dialog.current?.open) return
      if (response.ok && step === 'complete') {
        location.assign('/workspace')
      } else if (response.ok && step === 'verify') {
        setJoining(register)
        change('verify')
      } else if (response.status === 429) {
        setMessage('Please wait a minute before requesting another code.')
      } else if (response.status === 400) {
        setMessage(
          verifying
            ? 'Check the latest code or request another one.'
            : 'Check your contact details and try again.',
        )
      } else {
        setMessage('We couldn’t complete this request. Please try again later.')
      }
    } catch {
      setMessage('Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <dialog
      className="accessDialog"
      ref={dialog}
      aria-labelledby="accessTitle"
      onClose={dismiss}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close()
      }}
    >
      <div className="accessBody">
        <button className="accessClose" aria-label="Close" onClick={() => dialog.current?.close()}>
          ×
        </button>
        <div className="accessBrand">
          <span aria-hidden="true">↗</span> GrowthPilot AI
        </div>
        <h2 id="accessTitle">
          {verifying ? 'Check your inbox' : register ? 'Create your account' : 'Sign in'}
        </h2>
        <p>
          {verifying
            ? 'Enter the code sent to ' + email + '.'
            : register
              ? 'Tell us about your business. We’ll email a code to confirm your address.'
              : 'We’ll email you a one-time code.'}
        </p>
        <form onSubmit={submit} method="post" action="/api/access">
          <fieldset disabled={busy}>
            <div hidden={verifying}>
              {(register || (verifying && joining)) && <BusinessFields />}
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              {(register || (verifying && joining)) && <ContactPreferences />}
            </div>
            {verifying && (
              <label>
                Email code
                <input
                  name="token"
                  required
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6,10}"
                  minLength={6}
                  maxLength={10}
                />
              </label>
            )}
            <button className="accessSubmit">
              {busy
                ? 'Please wait…'
                : verifying
                  ? 'Verify and continue'
                  : register
                    ? 'Register'
                    : 'Send my code'}
              {!busy && <span aria-hidden="true">→</span>}
            </button>
          </fieldset>
        </form>
        {message && <p role="alert">{message}</p>}
        <div className="accessSwitch">
          {verifying ? (
            <button disabled={busy} onClick={() => change(joining ? 'register' : 'signin')}>
              Change email or request another code
            </button>
          ) : (
            <>
              {register ? 'Already registered? ' : 'New to GrowthPilot? '}
              <button disabled={busy} onClick={() => change(register ? 'signin' : 'register')}>
                {register ? 'Sign in' : 'Register'}
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
