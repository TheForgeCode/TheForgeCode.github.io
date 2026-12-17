'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { homeSections, person } from '@/lib/content/person'
export function SiteHeader() {
  const [dark,setDark]=useState(false)
  useEffect(()=>{setDark(document.documentElement.classList.contains('dark'))},[])
  const toggle=()=>{const next=!dark;document.documentElement.classList.toggle('dark', next);setDark(next);try{localStorage.setItem('portfolio-theme',next?'dark':'light')}catch{}}
  return <header className="site-header"><nav className="container-x header-inner" aria-label="Primary">
    <Link href="/" data-target className="brand">{person.name}</Link>
    <ul>{homeSections.map(s=><li key={s.id}><Link href={'/#'+s.id} data-target>{s.label}</Link></li>)}</ul>
    <button className="theme-toggle" onClick={toggle} aria-label={dark?'Switch to light theme':'Switch to dark theme'} title={dark?'Light theme':'Dark theme'}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
  </nav></header>
}
