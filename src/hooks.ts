import { useEffect } from 'react'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | FORME`
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) meta.content = description
  }, [title, description])
}

export function useEscape(handler: () => void, active = true) {
  useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handler()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [handler, active])
}

export function useLockBody(active: boolean) {
  useEffect(() => {
    if (!active) return

    const scrollX = window.scrollX
    const scrollY = window.scrollY
    const body = document.body
    const previous = {
      left: body.style.left,
      overflow: body.style.overflow,
      position: body.style.position,
      right: body.style.right,
      top: body.style.top,
      width: body.style.width,
    }

    Object.assign(body.style, {
      left: `${-scrollX}px`,
      overflow: 'hidden',
      position: 'fixed',
      right: '0',
      top: `${-scrollY}px`,
      width: '100%',
    })

    return () => {
      Object.assign(body.style, previous)
      const previousScrollBehavior = document.documentElement.style.scrollBehavior
      document.documentElement.style.scrollBehavior = 'auto'
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'auto' })
      document.documentElement.style.scrollBehavior = previousScrollBehavior
    }
  }, [active])
}
