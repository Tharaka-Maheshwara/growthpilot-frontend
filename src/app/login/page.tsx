import { redirect } from 'next/navigation'

// Keep old bookmarks and API redirects working without a separate login screen.
export default async function LoginRedirect({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>
}) {
  const { mode } = await searchParams
  redirect(mode === 'register' ? '/?access=register' : '/?access=signin')
}
