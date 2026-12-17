'use client'
import { useState } from 'react'
import { marqueeRows } from '@/lib/content/skills'
export function TechDivider() {
  const [paused,setPaused]=useState(false)
  return <div className="tech-strip" aria-label="Technologies">
    <div className="marquee" data-paused={paused} aria-hidden="true"><div className="marquee-track flex w-max">{[0,1].map(i=><div key={i} className="flex shrink-0">{marqueeRows[0].items.map(t=><span key={t}>{t} <span className="text-signal-hi">·</span></span>)}</div>)}</div></div>
    <button className="label-mono" type="button" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?'Play':'Pause'}</button>
  </div>
}
