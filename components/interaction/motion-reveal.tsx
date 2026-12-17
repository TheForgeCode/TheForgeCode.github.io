'use client'
import { useEffect } from 'react'
export function MotionReveal(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets=Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if(!('IntersectionObserver' in window))return
    const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}})},{threshold:.10,rootMargin:'0px 0px 30px 0px'})
    targets.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight+40){el.classList.add('reveal-pending');io.observe(el)}})
    return()=>{io.disconnect();targets.forEach(el=>el.classList.remove('reveal-pending','revealed'))}
  },[])
  return null
}
