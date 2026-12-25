'use strict'
const message=document.getElementById('message'),link=document.getElementById('open'),retry=document.getElementById('retry')
async function openQueue(){
 retry.hidden=true
 try{
  let response
  try {
   response=await fetch('https://raw.githubusercontent.com/mam4939/djsite/main/destination.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(6000)})
   if(!response.ok)throw Error()
  }catch{
   response=await fetch('./destination.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(6000)})
  }
  if(!response.ok)throw Error()
  const info=await response.json(),target=new URL(info.url)
  if(target.protocol!=='https:'||!(target.hostname.endsWith('.trycloudflare.com')||target.hostname==='djparty.tail8ebdfc.ts.net')||target.username||target.password||target.port)throw Error()
  target.pathname='/';target.search='';target.hash=''
  // Personal transfer links stay tied to the original host and are never forwarded.
  link.href=target.href;link.hidden=false
  message.textContent='Переходим к очереди. Если страница не открылась, нажми кнопку.'
  location.replace(target.href)
 }catch{
  message.textContent='Не удалось получить адрес сайта. Проверь интернет и попробуй ещё раз.'
  retry.hidden=false
 }
}
retry.onclick=openQueue
openQueue()
