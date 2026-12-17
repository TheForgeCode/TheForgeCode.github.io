'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { fieldPaths } from '@/lib/scene/field.mjs'

type Control = { setPaused: (value: boolean) => void; dispose: () => void }

export function ContourBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const controller = useRef<Control | null>(null)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.closest('section')
    const ctx = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !hero || !ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0, height = 0, ratio = 1, raf = 0, last = 0, time = 0
    let visible = true, stopped = false, disposed = false
    let targetX = .77, targetY = .55, x = targetX, y = targetY, force = 0, targetForce = 0
    let themeDark = document.documentElement.classList.contains('dark')
    const draw = (now: number) => {
      raf = 0
      if (disposed || !visible || document.hidden || !width || !height) return
      const dt = last ? Math.min((now - last) / 1000, .045) : 0
      last = now
      const moving = !stopped && !motion.matches
      if (moving) {
        time += dt
        const smoothing = 1 - Math.exp(-dt * 8)
        x += (targetX - x) * smoothing
        y += (targetY - y) * smoothing
        force += (targetForce - force) * smoothing
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, width, height)
      const paths = fieldPaths({ width, height, time, pointerX:x, pointerY:y, influence: force })
      const ink = themeDark ? '214,215,215' : '52,59,64'
      const warm = themeDark ? '221,147,101' : '153,78,43'
      const gradient = (accent: boolean, strong: boolean) => {
        const g = ctx.createLinearGradient(0, 0, width, 0)
        const col = accent ? warm : ink
        const alpha = accent ? .90 : strong ? .65 : .40
        g.addColorStop(0, `rgba(${col},0)`)
        g.addColorStop(.34, `rgba(${col},0.025)`)
        g.addColorStop(.53, `rgba(${col},${alpha * .28})`)
        g.addColorStop(.77, `rgba(${col},${alpha})`)
        g.addColorStop(1, `rgba(${col},${alpha * .58})`)
        return g
      }
      const normal = gradient(false,false)
      const strong = gradient(false,true)
      const accent = gradient(true,true)
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      for (const line of paths) {
        ctx.beginPath()
        line.points.forEach(([xx,yy],i) => i ? ctx.lineTo(xx,yy) : ctx.moveTo(xx,yy))
        ctx.lineWidth = line.accent ? 1.15 : line.strong ? .95 : .70
        ctx.strokeStyle = line.accent ? accent : line.strong ? strong : normal
        ctx.stroke()
      }
      if (moving) raf = requestAnimationFrame(draw)
    }
    const request = () => {
      if (!raf && visible && !disposed && !document.hidden) { last = 0; raf = requestAnimationFrame(draw) }
    }
    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = Math.round(bounds.width)
      height = Math.round(bounds.height)
      if (!width || !height) return
      // Native DPR up to 3x, with a memory guard for very large displays.
      ratio = Math.min(window.devicePixelRatio || 1, 3, Math.sqrt(12000000 / (width * height)))
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      request()
    }
    const pointer = (event: PointerEvent) => {
      if (stopped || motion.matches || event.pointerType === 'touch') return
      const bounds = canvas.getBoundingClientRect()
      targetX = (event.clientX - bounds.left) / Math.max(1, bounds.width)
      targetY = (event.clientY - bounds.top) / Math.max(1, bounds.height)
      targetForce = 1
      request()
    }
    const leave = () => { targetForce = 0; request() }
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0 }
      else request()
    }
    const onMotion = () => {
      if (motion.matches) { targetForce = 0; force = 0; time = 0; cancelAnimationFrame(raf); raf = 0 }
      request()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      if (visible) request()
      else { cancelAnimationFrame(raf); raf = 0 }
    }, { rootMargin: '50px' })
    io.observe(hero)
    const mo = new MutationObserver(() => { themeDark = document.documentElement.classList.contains('dark'); request() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    hero.addEventListener('pointermove', pointer, { passive: true })
    hero.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', onVisibility)
    motion.addEventListener('change', onMotion)
    window.addEventListener('resize', resize, { passive: true })
    controller.current = {
      setPaused(value) {
        stopped = value
        if (value) { cancelAnimationFrame(raf); raf = 0; force = 0; targetForce = 0 }
        request()
      },
      dispose() {
        disposed = true
        cancelAnimationFrame(raf)
        ro.disconnect(); io.disconnect(); mo.disconnect()
        hero.removeEventListener('pointermove', pointer)
        hero.removeEventListener('pointerleave', leave)
        document.removeEventListener('visibilitychange', onVisibility)
        motion.removeEventListener('change', onMotion)
        window.removeEventListener('resize', resize)
      },
    }
    resize()
    setReady(true)
    return () => { controller.current?.dispose(); controller.current = null }
  }, [])

  return <>
    <div className="contour-layer" aria-hidden="true"><canvas ref={canvasRef} /></div>
    {ready && <button type="button" className="contour-toggle" aria-pressed={paused}
      aria-label={paused ? 'Resume background motion' : 'Pause background motion'}
      onClick={()=>{controller.current?.setPaused(!paused);setPaused(!paused)}}
    >{paused?<Play size={15}/>:<Pause size={15}/>}<span>{paused?'Resume motion':'Pause motion'}</span></button>}
  </>
}
