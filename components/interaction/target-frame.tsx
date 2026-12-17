'use client'

import { useEffect, useRef } from 'react'

/**
 * Corner-bracket frame that snaps onto elements marked with `data-target`.
 * It never replaces the native cursor and only runs on fine, hover-capable pointers.
 */
export function TargetFrame() {
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!finePointer.matches) return

    let current: HTMLElement | null = null
    let raf = 0

    const place = () => {
      if (!current || !current.isConnected) return hide()
      const rect = current.getBoundingClientRect()
      const pad = Number(current.dataset.targetPad ?? 6)
      frame.style.transform = `translate3d(${rect.left - pad}px, ${rect.top - pad}px, 0)`
      frame.style.width = `${rect.width + pad * 2}px`
      frame.style.height = `${rect.height + pad * 2}px`
    }

    const show = (target: HTMLElement) => {
      const wasHidden = frame.dataset.active !== 'true'
      current = target
      if (wasHidden) {
        // appear in place instead of gliding in from the previous target
        frame.style.transitionProperty = 'opacity'
        place()
        requestAnimationFrame(() => {
          frame.style.transitionProperty = ''
        })
      } else {
        place()
      }
      frame.dataset.active = 'true'
    }

    const hide = () => {
      current = null
      frame.dataset.active = 'false'
    }

    const resolve = (node: EventTarget | null) =>
      node instanceof Element ? node.closest<HTMLElement>('[data-target]') : null

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const target = resolve(e.target)
      if (target === current) return
      if (target) show(target)
      else hide()
    }

    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) hide()
    }

    const onFocusIn = (e: FocusEvent) => {
      const target = resolve(e.target)
      if (target && target.matches(':focus-visible')) show(target)
    }

    const onFocusOut = () => {
      if (current && !current.matches(':hover')) hide()
    }

    const onViewportChange = () => {
      if (!current) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(place)
    }

    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)
    window.addEventListener('scroll', onViewportChange, { passive: true })
    window.addEventListener('resize', onViewportChange)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
      window.removeEventListener('scroll', onViewportChange)
      window.removeEventListener('resize', onViewportChange)
    }
  }, [])

  const corner = 'absolute size-2.5 border-signal-hi'

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      data-active="false"
      className="pointer-events-none fixed left-0 top-0 z-[70] opacity-0 transition-[transform,width,height,opacity] duration-500 ease-frame data-[active=true]:opacity-100"
    >
      <span className={`${corner} left-0 top-0 border-l border-t`} />
      <span className={`${corner} right-0 top-0 border-r border-t`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />
    </div>
  )
}
