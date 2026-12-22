'use client'

import { useEffect, useRef, useState } from 'react'
import './social.css'

type Account = { id: string; platform: string; username: string; status: string }
type Directory = { configured: boolean; networks: Record<string, string>; accounts: Account[] }

const preview: Directory = {
  configured: true,
  networks: {
    facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube',
    linkedin: 'LinkedIn', twitter: 'X', threads: 'Threads', pinterest: 'Pinterest',
    whatsapp: 'WhatsApp Business', bluesky: 'Bluesky', reddit: 'Reddit',
  },
  accounts: [
    { id: '1', platform: 'instagram', username: '@lane7kitchen', status: 'connected' },
    { id: '2', platform: 'facebook', username: 'Lane 7 Kitchen', status: 'connected' },
  ],
}

async function request<T>(params: Record<string, string>): Promise<T> {
  const response = await fetch('/api/social', { method: 'POST', body: new URLSearchParams(params) })
  if (!response.ok) throw Error('Request failed')
  return response.json()
}

export function SocialAccounts({ demo = false }: { demo?: boolean }) {
  const [directory, setDirectory] = useState<Directory | undefined>(demo ? preview : undefined)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, selectAccount] = useState<Account>()
  const [platform, setPlatform] = useState('instagram')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [authorization, setAuthorization] = useState<{authUrl:string;connectionId:string}>()

  const refreshing = useRef(false)

  async function refresh() {
    if (refreshing.current) return
    refreshing.current = true
    setBusy(true)
    setAuthorization(undefined)
    setNotice('')
    try {
      const result = await request<Directory>({ action: 'list' })
      setDirectory(result)
      if (result.configured) setNotice('Account list updated.')
    } catch {
      setNotice('Could not load accounts. Check your session and try again.')
    } finally {
      refreshing.current = false
      setBusy(false)
    }
  }

  useEffect(() => {
    if (demo) return
    const timer = window.setTimeout(refresh, 0)
    return () => window.clearTimeout(timer)
  }, [demo])

  useEffect(() => {
    if (!authorization) return

    let stopped = false
    let checking = false
    let timer: ReturnType<typeof setTimeout>
    const deadline = Date.now() + 5 * 60_000
    const { connectionId } = authorization

    async function check() {
      if (stopped || checking || document.hidden) return
      clearTimeout(timer)
      if (Date.now() >= deadline) {
        setAuthorization(undefined)
        setNotice('Automatic checks paused. Refresh to see your accounts or start again.')
        return
      }
      checking = true
      try {
        const { status } = await request<{ status: string }>({ action: 'status', connectionId })
        if (stopped) return
        if (status === 'connected') {
          await refresh()
          return
        }
        if (status === 'failed' || status === 'expired') {
          setNotice('Connection was not completed. Select Continue to try again.')
          setAuthorization(undefined)
          return
        }
        setNotice(status === 'awaiting_selection'
          ? 'Choose a page or account in the sign-in tab.'
          : 'Waiting for you to approve access…')
      } catch {
        if (stopped) return
        setNotice('Still checking. You can also refresh the account list.')
      } finally {
        checking = false
      }
      timer = setTimeout(check, 6000)
    }

    timer = setTimeout(check, 4000)
    document.addEventListener('visibilitychange', check)
    return () => {
      stopped = true
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [authorization])

  async function manage(account?: Account) {
    if (!directory?.configured || busy) return
    dialog.current?.close()
    setAuthorization(undefined)
    setNotice('')
    if (demo) {
      const accounts = account
        ? directory.accounts.filter(item => item.id !== account.id)
        : [...directory.accounts, { id: crypto.randomUUID(), platform,
            username: 'Sample ' + directory.networks[platform] + ' ' + (directory.accounts.length + 1),
            status: 'connected' }]
      setDirectory({ ...directory, accounts })
      setNotice(account ? 'Sample removed.' : directory.networks[platform] + ' sample added. Your real accounts are unchanged.')
      return
    }
    setBusy(true)
    try {
      if (account) {
        await request({ action: 'disconnect', id: account.id })
        setNotice('Disconnect requested. Refresh in a moment to check the result.')
      } else {
        const result = await request<{ authUrl: string; connectionId: string }>({ action: 'connect', platform })
        setAuthorization(result)
      }
    } catch {
      setNotice('Could not complete the request. Refresh to check the account status.')
    } finally {
      setBusy(false)
    }
  }

  const network = directory?.networks[platform]
  const selectedNetwork = selected && directory?.networks[selected.platform]
  const removeLabel = demo ? 'Remove sample' : 'Disconnect'

  return (
    <section id="social-accounts" className="socialHub" aria-label="Social accounts">
      <div className="socialTitle">
        <h2>Social accounts</h2>
        {!demo && <button type="button" disabled={busy} onClick={refresh}>Refresh</button>}
      </div>
      {demo ? (
        <p className="socialGuide">
          These accounts are fictional. Reload this page to start over.
        </p>
      ) : (
        <p>Manage connections here. Adding an account won’t publish anything or send messages.</p>
      )}
      {directory && !directory.configured && (
        <p className="socialGuide">Your workspace isn’t ready to connect accounts yet. Ask your administrator to enable social connections.</p>
      )}
      {directory?.configured && <>
        <label htmlFor="network">1. Choose a network</label>
        <div className="socialControls">
          <select id="network" value={platform} disabled={busy} onChange={event => {
            setPlatform(event.target.value)
            setAuthorization(undefined)
            setNotice('')
          }}>
            {Object.entries(directory.networks).map(([id, name]) =>
              <option key={id} value={id}>{name}</option>)}
          </select>
          <button onClick={() => manage()} disabled={busy}>
            {demo ? 'Add sample account' : authorization ? 'Get a new link' : 'Continue →'}
          </button>
        </div>
        {!demo && !authorization && <p className="socialHint">Next, you’ll get a sign-in link for {network}. You can cancel before granting access.</p>}
        <div aria-live="polite">
          {authorization && <div className="socialGuide">
            <strong>Finish connecting {network}</strong>
            <ol>
              <li>Open the link below. Zernio handles sign-in in a new tab.</li>
              <li>Check the account name and requested permissions. Approve only if you agree.</li>
              <li>Return here. Your account list will update automatically.</li>
            </ol>
            <a href={authorization.authUrl} target="_blank" rel="noreferrer">Continue to {network} ↗</a>
          </div>}
        </div>
      </>}
      <p role="status">{busy ? 'Updating accounts…' : notice}</p>
      {directory?.configured && <>
        <h3>{demo ? '2. Sample accounts' : 'Your accounts'} ({directory.accounts.length})</h3>
        {!directory.accounts.length && <p>No accounts yet. Choose a network above to get started.</p>}
        {directory.accounts.map(account => {
          const name = directory.networks[account.platform] || account.platform
          const needsHelp = account.status === 'disconnected'
          return (
            <div key={account.id} className="socialRow">
              <span aria-hidden="true">{name.slice(0, 2).toUpperCase()}</span>
              <div>
                <strong>{account.username || name}</strong>
                <small>{name} · {account.status === 'connected' ? '✓ Connected' : account.status.replaceAll('_', ' ')}</small>
                {needsHelp && <small>Choose {name} above to sign in again.</small>}
              </div>
              <button disabled={busy} aria-label={removeLabel+' '+name+' '+account.username}
                onClick={() => { selectAccount(account); dialog.current?.showModal() }}>{removeLabel}</button>
            </div>
          )
        })}
        <details>
          <summary>What happens if I {demo ? 'remove a sample' : 'disconnect an account'}?</summary>
          <p>{demo ? 'Only this practice list changes. Your real accounts are never accessed.' :
            'The account will stop working in this workspace. Your social profile and existing posts stay on the network. You can also review access in the network’s settings.'}</p>
        </details>
        <dialog ref={dialog} aria-labelledby="removeTitle" aria-describedby="removeHelp" onClose={() => selectAccount(undefined)}>
          <h3 id="removeTitle">{removeLabel} from {selectedNetwork}?</h3>
          <p id="removeHelp"><strong>{selected?.username}</strong> {demo ? 'will be removed from this practice list only.' :
            'will no longer be connected to this workspace. This won’t delete your social profile or posts.'}</p>
          <div className="socialControls">
            <button onClick={() => dialog.current?.close()}>Cancel</button>
            <button className="socialRemove" onClick={() => selected && manage(selected)}>{removeLabel}</button>
          </div>
        </dialog>
      </>}
    </section>
  )
}
