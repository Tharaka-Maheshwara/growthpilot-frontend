'use client'
import { SocialAccounts } from '../../components/social/SocialAccounts'
import {useEffect,useState} from 'react'

type Studio = {
  email:string
  businessName?:string
  workspace:{name:string}|null
  drafts:{id:string,headline:string,offer:string}[]
}
export default function Workspace(){
  const [studio,setStudio]=useState<Studio>()
  const [error,setError]=useState(false)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function loadWorkspace() {
      setError(location.search.includes('error=1'))
      try {
        const response = await fetch('/api/workspace', { cache: 'no-store', signal })
        if (signal.aborted) return
        if ([401, 503].includes(response.status)) {
          location.replace('/?access=signin')
          return
        }
        if (!response.ok) throw new Error('Workspace unavailable')
        const data: Studio = await response.json()
        if (!signal.aborted) setStudio(data)
      } catch {
        if (!signal.aborted) setError(true)
      }
    }

    // Cancel a discarded mount before it starts a session request.
    const timer = window.setTimeout(loadWorkspace, 0)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [])

  if (!studio) {
    return error ? (
      <div role="alert">
        <h1>We couldn’t open your workspace</h1>
        <p>Check your connection and try again.</p>
        <button onClick={() => location.reload()}>Try again</button>
      </div>
    ) : <p role="status">Opening your workspace…</p>
  }

  return (
    <div className="workspaceContent">
      <h1>{studio.workspace?.name || 'Set up your workspace'}</h1>
      <small>Signed in as {studio.email}</small>
      {error && <aside role="alert">Your changes weren’t saved. Check the details and try again.</aside>}
      {studio.workspace && (
        <>
          <nav aria-label="Workspace shortcuts">
            <a href="#social-accounts">Social accounts</a>
            <a href="#new-draft">New draft</a>
            <a href="#saved-drafts">Saved drafts</a>
          </nav>
          <SocialAccounts />
        </>
      )}
      <form action="/api/save" method="post" id="new-draft">
        {studio.workspace ? (
          <>
            <h2>Write a campaign draft</h2>
            <p>Only you can see this draft. Saving it won’t publish a post.</p>
            <label>Headline<input name="headline" required maxLength={120} placeholder="Weekend lunch special" /></label>
            <label>Offer details<input name="offer" required maxLength={160} placeholder="Rice and curry for Rs. 990" /></label>
          </>
        ) : (
          <>
            <p>Enter your business name to start saving drafts and managing your social accounts.</p>
            <label>Business name<input name="name" defaultValue={studio.businessName} required maxLength={80} autoComplete="organization" placeholder="Your business name" /></label>
          </>
        )}
        <button>{studio.workspace ? 'Save private draft' : 'Create my workspace →'}</button>
      </form>
      {studio.workspace && (
        <section id="saved-drafts">
          <h2>Recent drafts</h2>
          {!studio.drafts.length && <p>Your first draft will appear here after you save it.</p>}
          {studio.drafts.map(draft => (
            <article key={draft.id}><strong>{draft.headline}</strong><br />{draft.offer}</article>
          ))}
        </section>
      )}
      <hr />
      <form action="/api/logout" method="post">
        <button name="scope" value="local">Sign out on this device</button>
        <details>
          <summary>Other devices</summary>
          <p>End your sessions on all devices. Other devices may stay signed in until their current access expires.</p>
          <button name="scope" value="global">Sign out on all devices</button>
        </details>
      </form>
    </div>
  )
}
