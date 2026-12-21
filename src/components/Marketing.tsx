'use client'
import {useEffect,useState} from 'react'
import {businesses as list,agents} from '../data/businesses'
import './marketing.css'

const photo=(i:number)=>'/studio/'+i+'.jpg'
const steps=['Give one clear instruction','Plan the month','Review your plan','Design posts and stories','Cut the Reels','Check the details','Review your calendar']
const intro=['Your entire marketing team for your','ඔබේ ව්‍යාපාරයට අලෙවිකරණ කණ්ඩායමක්','உங்கள் வணிகத்திற்கான சந்தைப்படுத்தல் குழு']
const desc=['Strategy, graphic design, Reels and copy in Sinhala, Tamil and English. Plan a month of content and approve every piece.','සිංහල, දෙමළ සහ ඉංග්‍රීසි භාෂාවලින් දැන්වීම් සහ වීඩියෝ සැලසුම් කරන්න.','சிங்களம், தமிழ் மற்றும் ஆங்கிலத்தில் உங்கள் விளம்பரங்களையும் காணொளிகளையும் திட்டமிடுங்கள்.']
const copy=['Order on WhatsApp','WhatsApp හරහා ඇණවුම් කරන්න','WhatsApp மூலம் ஆர்டர் செய்யுங்கள்']
const plans=[['Starter','Free','3 posts','1 motion Reel'],['Solo','Rs. 1,990','10 posts','2 motion Reels'],['Growth','Rs. 4,990','20 posts & stories','5 motion Reels'],['Pro','Rs. 9,990','40 posts & stories','12 motion Reels'],['Agency','Rs. 24,990','5 workspaces','40 motion Reels']]
function Artwork({i,reel=false,offer,color}:{i:number,reel?:boolean,offer?:string,color?:string}){
 const [,brand,tag,detail]=list[i]
 return <div className={'art '+(reel?'motionAd':'')}><img alt={brand} src={photo(i)}/><div><mark style={{backgroundColor:color}}>{offer||tag}</mark><strong>{brand}</strong><small>{detail}</small></div>{reel&&<><span>▶ &nbsp; 0:12</span><i/></>}</div>
}
function Planner({i,lang}:{i:number,lang:number}){
 const [brief,set]=useState(list[i][2]+' · '+list[i][3])
 const [done,run]=useState(brief),[stage,step]=useState(0),[ok,approve]=useState(false)
 const messages=[done,'12 posts, 5 Reels and 2 stories. Feature your offer on Fridays and weekends.','Confirm the offer before preparing artwork.','Use the approved headline on a feed post and a vertical story.','Open with the offer, show the product, then invite customers to message you.','Check the amount, availability and contact details before publishing.',ok?'Draft approved locally. No posts have been sent.':'Review the dates and approve your sample plan.']
 return <>
 <section id="prompt"><div className="wrap"><label>Interactive AI prompt · sample</label><h2>Tell GrowthPilot once.<br/>Plan your entire month.</h2>
 <form className="panel" onSubmit={e=>{e.preventDefault();if(brief.trim()){run(brief.trim());approve(false);step(1)}}}>
 <div className="flex"><input aria-label="Campaign offer" required maxLength={150} value={brief} onChange={e=>{set(e.target.value);approve(false)}}/><button className="yellow">Generate plan →</button></div>
 <div className="chips">{[0,2,4,19].map(n=><button key={n} type="button" onClick={()=>{set(list[n][2]+' · '+list[n][3]);approve(false)}}>{list[n][0]}</button>)}</div>
 <div key={done} className="third reveal" aria-live="polite">{[['01 / Strategy','19 pieces built around '+done],['02 / Opening line',done+' — '+copy[lang]],['03 / Review','Confirm the price and availability with the owner.']].map(([t,v])=><div key={t}><b>{t}</b><p>{v}</p></div>)}</div></form></div></section>
 <section id="workflow" className="tint"><div className="wrap"><label>Monthly workflow</label><h2>7 steps from one prompt to<br/>a full month on your calendar.</h2><div className="split">
 <div>{steps.map((s,n)=><button className="step" key={s} aria-pressed={stage===n} onClick={()=>step(n)}><b>{n+1}</b>{s}</button>)}</div>
 <article className="box"><mark>Step {stage+1} of 7</mark><div key={stage} className="reveal"><h3>{steps[stage]}</h3><p>{messages[stage]}</p></div><b>Sample month · 19 pieces</b>
 <div className="days">{Array.from({length:30},(_,n)=><span key={n} className={n%6===4?'pink':n%6===2||n%6===0||n===29?'':n<29?'gold':''}>{n+1}</span>)}</div>
 <small>Yellow · Posts & stories &nbsp; Pink · Reels</small><p>{done}</p>
 <button className="dark" disabled={brief.trim()!==done||ok} onClick={()=>approve(true)}>{brief.trim()!==done?'Generate the updated plan':ok?'✓ Draft approved':'Approve sample month →'}</button></article></div></div></section></>
}
function Team(){
 const [agent,select]=useState(0),[play,start]=useState(false)
 useEffect(()=>{if(!play)return;const id=setTimeout(()=>{if(agent===5)start(false);else select(agent+1)},1400);return()=>clearTimeout(id)},[agent,play])
 return <section id="team"><div className="wrap"><label>6 specialists, one brief</label><h2>Who does the work behind your brand?</h2>
 <div className="third">{agents.map(([name,info],n)=><button key={name} className="box role" aria-pressed={n===agent} onClick={()=>{select(n);start(false)}}><mark>0{n+1}</mark><h3>{name}</h3><p>{info}</p></button>)}</div>
 <div className="flex box summary"><div key={agent} className="reveal"><label>{agents[agent][0]} delivers</label><h3>{agents[agent][2]}</h3></div><button className="yellow" onClick={()=>{if(!play)select(0);start(!play)}}>{play?'Pause':'Simulate team handoff →'}</button></div></div></section>
}
function HeroBackdrop({paused}:{paused:boolean}){
 const tracks=[[3,0,7,2,4],[6,8,2,5,9],[4,7,0,3,8],[2,5,9,6,1],[0,3,8,4,7],[9,6,1,2,5],[8,4,7,0,3]]
 return <div className="heroBackdrop" aria-hidden="true" data-paused={paused}>
  <div className="posterWall">
   {tracks.map((ids,row)=><div className="posterTrack" key={row}>
    {/* Two identical runs make the halfway reset seamless. */}
    {[...ids,...ids].map((id,index)=>
     <div className="wallAd" key={index} style={{backgroundImage:'linear-gradient(transparent 30%, #190512d9),url('+photo(id)+')'}}>
      <span>{list[id][1]}</span>
      <strong>{list[id][2]}</strong>
     </div>
    )}
   </div>)}
  </div>
 </div>
}

function PricingCards(){
 return (
   <div className="planGrid">
    {plans.map(([name,price,a,b],index)=>(
     <article key={name} className="planCard" data-featured={name==='Growth'}>
      <div className="planTop">
       <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        {Array.from({length:5},(_,bar)=><rect key={bar} x={1+bar*5.5} y={20-bar*4} width="4" height={6+bar*4} rx="1.5" fill="currentColor" opacity={bar<=index?1:.16}/>)}
       </svg>
       {name==='Growth'&&<span>Recommended</span>}
      </div>
      <h3>{name}</h3>
      <div className="planAmount">{price}<small> / month</small></div>
      <ul><li>{a}</li><li>{b}</li></ul>
      <a href="/login" aria-label={'Start free with '+name}>Start free <span aria-hidden="true">↗</span></a>
     </article>
    ))}
   </div>

 )
}

export default function Marketing({page='home'}:{page?:'home'|'prompt'|'team'}){
 const [i,change]=useState(0),[auto,rotate]=useState(true),[lang,setLang]=useState(0),[media,show]=useState(-1),[filter,format]=useState(0),[color,paint]=useState('#ffda15'),[tag,edit]=useState(''),[menu,toggle]=useState(false)
 const home=page==='home'
 function pick(n:number){change(n);rotate(false);edit('')}
 useEffect(()=>{
  if(!home||!auto||media>=0||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const id=setInterval(()=>{if(scrollY<180&&!document.hidden)change(x=>(x+1)%25)},6200)
  return()=>clearInterval(id)
 },[home,auto,media])
 const [category,brand]=list[i]
 const choices=<select aria-label="Business category" value={i} onChange={e=>pick(+e.target.value)}>{list.map(([name],n)=><option key={name} value={n}>{name}</option>)}</select>
 return <div className="gp">
 <header><div className="wrap flex"><a className="logo" href="/"><mark>↗</mark> GrowthPilot AI</a>
 <nav className={menu?'open':''} onClick={()=>toggle(false)}><a href="/prompt-studio">Workflow</a><a href="/ai-team">AI Team</a><a href="/#studio">Video Studio</a><a href="/#gallery">Gallery</a><a href="/#pricing">Pricing</a><a href="/#faq">FAQ</a></nav>
 <div className="languages">{['EN','සිං','தமிழ்'].map((l,n)=><button key={l} aria-pressed={n===lang} onClick={()=>setLang(n)}>{l}</button>)}</div>
 <a className="yellow" href="/login">Start free ↗</a><button className="menu" aria-label="Menu" onClick={()=>toggle(!menu)}>☰</button></div></header>
 <div className="hero">{home&&<HeroBackdrop paused={!auto||media>=0}/>}<div className="wrap">
 <div className="split">
 <div><span className="badge">✦ &nbsp; Built for Sri Lankan businesses</span>
 <h1>{home?intro[lang]:page==='team'?'Meet your 6-person AI marketing team':'One prompt. Your entire monthly campaign.'}<br/><em key={i}>{home?category.toLowerCase()+'.':page==='team'?'Built for Sri Lanka':'See it in action'}</em></h1>
 <p>{desc[lang]}</p>
 <div className="buttons"><a className="yellow" href={home?'/login':page==='team'?'#team':'#prompt'}>{home?'Start free →':page==='team'?'Explore specialists ↓':'Try a brief ↓'}</a><button className="dark" onClick={()=>show(i)}>▶ &nbsp; Watch reel</button></div>
 <small>✓ &nbsp; LKR pricing &nbsp; &nbsp; ◷ &nbsp; Monthly planning &nbsp; &nbsp; ✓ &nbsp; You approve</small></div>
 {home?<div className="stage reveal" key={i} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--shift',((e.clientX-r.left)/r.width-.5)*15+'px')}}>
 <Artwork i={i}/><button className="phone" aria-label="Play sample reel" onClick={()=>show(i)}><Artwork i={i} reel/></button>
 <aside><mark>✦</mark><div>Copywriter AI<small>Sinhala & Tamil hooks</small></div></aside><aside><mark>▦</mark><div>Strategist AI<small>19 pieces planned</small></div></aside></div>:
 <div className="panel"><label>Sample campaign · {brand}</label>{agents.slice(0,4).map(([a,,b])=><p key={a}>{a} &nbsp; → &nbsp; {b}</p>)}{choices}</div>}
 </div>
 {home&&<div className="categories"><div className="flex"><b>Preview your business</b><button onClick={()=>rotate(!auto)}>{i+1} / 25 &nbsp; {auto?'Ⅱ Pause':'▶ Rotate'}</button></div>
 <div className="chips">{list.map(([name],n)=><button key={name} aria-pressed={n===i} onClick={()=>pick(n)}>{name}</button>)}</div></div>}
 </div></div>
 {home&&<div className="ticker"><div>{[1,2].map(n=><span key={n}>✦　 Instagram Reels & Stories　 ·　 Beat-synced TikTok ads　 ·　 WhatsApp Status promos　 ·　 සිංහල · தமிழ் · English　 ·　 LKR pricing　　 </span>)}</div></div>}
 {page!=='team'&&<Planner key={i} i={i} lang={lang}/>}
 {page!=='prompt'&&<Team/>}
 {!home&&<section className="tint"><div className="wrap"><label>Campaign showcase · {brand}</label><h2>From brief to approval.</h2><div className="third"><Artwork i={i}/><button onClick={()=>show(i)}><Artwork i={i} reel/></button><article className="box"><h3>Review before posting</h3><p>{list[i][2]}</p><p>{list[i][3]}</p><a className="dark" href="/#gallery">Explore the gallery →</a></article></div></div></section>}
 {home&&<>
 <section className="tint"><div className="wrap split"><div><label>Graphic design editor · Demo</label><h2>Make the offer yours.</h2>{choices}<input placeholder={list[i][2]} aria-label="Offer badge" value={tag} maxLength={36} onFocus={()=>rotate(false)} onChange={e=>edit(e.target.value)}/><div className="buttons">{['#ffda15','#ff97bc','#79edce'].map(c=><button aria-label={'Accent '+c} style={{background:c}} className="swatch" key={c} onClick={()=>paint(c)}>{color===c?'✓':''}</button>)}</div></div><Artwork i={i} color={color} offer={tag}/></div></section>
 <section id="studio"><div className="wrap"><label>Video production studio · Motion previews</label><h2>Reels, TikToks & WhatsApp Status.</h2><div className="third">{[4,0,6].map(n=><button key={n} onClick={()=>show(n)}><Artwork i={n} reel/></button>)}</div></div></section>
 <section><div className="wrap split"><div><label>Marketing autopilot · Demo checklist</label><h2>Ready for this month?</h2>{['Choose your offer','Prepare WhatsApp quick replies','Review your campaign'].map(x=><p key={x}><input type="checkbox"/> {x}</p>)}</div><article className="box"><label>Check your business details</label><h3>{brand}</h3><p>Offer · {list[i][2]}</p><p>Details · {list[i][3]}</p><a className="dark" href="/prompt-studio">Try a sample plan ↗</a></article></div></section>
 <section id="gallery" className="tint"><div className="wrap"><label>Sample gallery</label><h2>Designs & short videos for every business.</h2><div className="flex">{choices}<div className="buttons">{['All media','Designs','Reels'].map((x,n)=><button key={x} className={filter===n?'dark':'plain'} onClick={()=>format(n)}>{x}</button>)}</div></div>
 <div className="third gallery">{filter!==2&&<><Artwork i={i}/><div className="story"><b>{brand}</b><h2>{list[i][2]}</h2>{list[i][3]}</div></>}{filter!==1&&<button onClick={()=>show(i)}><Artwork i={i} reel/></button>}</div></div></section>
 <section><div className="wrap"><label>Trilingual copy</label><h2>English, සිංහල and தமிழ்.</h2><div className="third">{copy.map((x,n)=><article className="box" key={x}><label>{['English','සිංහල','தமிழ்'][n]}</label><h3>{x}</h3></article>)}</div></div></section>
 <section id="pricing" aria-labelledby="pricing-title">
  <div className="wrap">
   <div className="planHeading">
    <span>Proposed pricing · LKR</span>
    <h2 id="pricing-title">Monthly plans in Sri Lankan Rupees.</h2>
   </div>
   <PricingCards/>
  </div>
 </section>
 <section id="faq"><div className="wrap"><label>FAQ</label><h2>Questions from business owners</h2>{[['Which languages can I preview?','Switch the hero introduction and sample calls to action between English, Sinhala and Tamil.'],['Will anything be published?','No. All campaigns and approvals in this demo stay in your browser.'],['Can I buy a plan?','These are preview prices. Checkout is not enabled.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section></>}
 <footer><div className="wrap flex"><b>GrowthPilot AI</b><a href="/">Home</a><a href="/prompt-studio">Prompt Studio</a><a href="/ai-team">AI Team</a><button onClick={()=>window.scrollTo(0,0)}>Back to top ↑</button></div></footer>
 {media>=0&&<Reel i={media} close={()=>show(-1)}/>}
 </div>
}
function Reel({i,close}:{i:number,close:()=>void}){
 const [tick,time]=useState(0),[paused,pause]=useState(false)
 useEffect(()=>{if(paused)return;const id=setInterval(()=>time(t=>(t+1)%120),100);return()=>clearInterval(id)},[paused])
 return <dialog className="reelDialog" ref={d=>{if(d&&!d.open)d.showModal()}} onCancel={close}>
 <div className="art"><img src={photo(i)} alt="" style={{transform:'scale('+(1+tick/430)+')'}}/><div><mark>Motion demo · {12-Math.floor(tick/10)}s</mark><strong key={Math.floor(tick/40)} className="reveal">{list[i][1+Math.floor(tick/40)]}</strong></div></div>
 <progress max={120} value={tick}/><div className="flex"><button onClick={()=>pause(!paused)}>{paused?'Play':'Pause'}</button><button onClick={close}>Close ×</button></div></dialog>
}
