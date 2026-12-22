import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import Studio from './Studio'

export default async function WorkspacePage(){
  // Fast redirect only. The API validates the session before releasing any data.
  if(!(await cookies()).getAll().some(c=>c.name.startsWith('sb-'))) redirect('/?access=signin')
  return <Studio/>
}
