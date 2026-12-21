'use client'
import {useEffect,useState} from 'react'

type Studio = {
  email:string
  workspace:{name:string}|null
  drafts:{id:string,headline:string,offer:string}[]
}
export default function Workspace(){
  const [studio,setStudio]=useState<Studio>()
  const [error,setError]=useState(false)
  useEffect(()=>{
    setError(location.search.includes('error=1'))
    fetch('/api/workspace',{cache:'no-store'}).then(async response=>{
      if([401,503].includes(response.status)) return location.replace('/login')
      if(!response.ok) throw Error()
      setStudio(await response.json())
    }).catch(()=>setError(true))
  },[])
  if(!studio) return <p>{error?'Workspace unavailable. Try again.':'Checking your session…'}</p>
  return <>
    <h1>{studio.workspace?.name||'Set up your studio'}</h1>
    <small>{studio.email}</small>
    {error&&<aside role="alert">Unable to save. Check your details and try again.</aside>}
    <form action="/api/save" method="post">
      {studio.workspace?<><h2>New campaign draft</h2>
        <label>Headline<input name="headline" required maxLength={120}/></label>
        <label>Offer<input name="offer" required maxLength={160}/></label></>:
        <label>Business name<input name="name" required maxLength={80}/></label>}
      <button>{studio.workspace?'Save private draft':'Create workspace'}</button>
    </form>
    {studio.drafts.map(d=><article key={d.id}><strong>{d.headline}</strong><br/>{d.offer}</article>)}
    <hr/><form action="/api/logout" method="post"><button>Sign out</button></form>
  </>
}
