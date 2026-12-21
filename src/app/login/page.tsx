export const dynamic='force-dynamic'
export default async function Login({searchParams}:{searchParams:Promise<{code?:string,error?:string}>}){
 const ready=await fetch((process.env.API_BASE_URL || 'http://127.0.0.1:3221') + '/api/health',{cache:'no-store'}).then(r=>r.json()).then(x=>x.ready).catch(()=>false)
 const {code,error}=await searchParams
 return <><h1>{code?'Check your inbox':'Your campaign studio'}</h1>
 <p>{code?'Confirm your email and enter the one-time code.':'Sign in or create a workspace with an email code.'}</p>
 {!ready&&<aside>Local preview · Sign-in is disabled until Supabase is connected. You can still <a href="/index.html">explore the demo</a>.</aside>}
 {error&&<aside role="alert">Unable to sign in. Check your details or request a new code later.</aside>}
 <form method="post" action="/api/login"><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
 {code&&<label>Email code<input name="token" autoComplete="one-time-code" inputMode="numeric" required maxLength={12}/></label>}
 <button disabled={!ready}>{code?'Verify and continue':'Send my code →'}</button></form>
 {code&&<a href="/login">Request another code</a>}</>
}


