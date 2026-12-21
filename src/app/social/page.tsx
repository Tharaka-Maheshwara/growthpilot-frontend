import { SocialAccounts } from '../../components/social/SocialAccounts'
import { signInReady } from '../signInReady'
import './access.css'

type Props = { searchParams: Promise<{ practice?: string }> }

export default async function SocialPage({ searchParams }: Props) {
  const { practice } = await searchParams
  const ready = await signInReady()

  if (!ready || practice === '1') {
    return (
      <div className="accessPanel">
        <span className="accessBadge">Practice mode</span>
        <h1>Try connecting an account</h1>
        {!ready && <p>Live connections are unavailable. You can try the steps below without signing in.</p>}
        <SocialAccounts demo />
        <a href={ready ? '/workspace#social-accounts' : '/social'}>
          {ready ? 'Connect a real account →' : 'Check availability again'}
        </a>
      </div>
    )
  }

  return (
    <div className="accessPanel">
      <span className="accessBadge">Social accounts</span>
      <h1>Connect your first account</h1>
      <ol className="connectSteps">
        <li>Open your workspace. Sign in if prompted.</li>
        <li>Choose a network, then select Continue.</li>
        <li>Check the account and permissions before approving.</li>
      </ol>
      <a className="accessAction" href="/workspace#social-accounts">Open my workspace →</a>
      <p>Connecting won’t publish anything or send messages.</p>
      <a href="/social?practice=1">Try sample accounts first</a>
    </div>
  )
}
