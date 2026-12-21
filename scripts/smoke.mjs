import assert from 'node:assert/strict'
const root='http://127.0.0.1:3220'
const get=path=>fetch(root+path)
assert.match(await (await get('/')).text(),/GrowthPilot/)
assert.equal((await get('/workspace')).url,root+'/login')
assert.match(await (await get('/login')).text(),/Sign-in is disabled/)
assert.deepEqual(await (await get('/api/health')).json(),{ready:false})
assert.equal((await get('/api/workspace')).status,503)
for(const origin of [root,'https://example.com']){
  const response=await fetch(root+'/api/save',{method:'POST',headers:{origin},body:new URLSearchParams()})
  assert.equal(response.status,origin===root?503:403)
}
console.log('Homepage, sign-in, redirects, API proxy and restricted writes passed.')
