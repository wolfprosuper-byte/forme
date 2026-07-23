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
    const root = document.documentElement
    const body = document.body
    const previousRoot = {
      overflow: root.style.overflow,
      overscrollBehavior: root.style.overscrollBehavior,
    }
    const previousBody = {
      overflow: body.style.overflow,
      overscrollBehavior: body.style.overscrollBehavior,
    }

    Object.assign(root.style, {
      overflow: 'hidden',
      overscrollBehavior: 'none',
    })
    Object.assign(body.style, {
      overflow: 'hidden',
      overscrollBehavior: 'none',
    })

    return () => {
      Object.assign(root.style, previousRoot)
      Object.assign(body.style, previousBody)
      const previousScrollBehavior = document.documentElement.style.scrollBehavior
      document.documentElement.style.scrollBehavior = 'auto'
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'auto' })
      document.documentElement.style.scrollBehavior = previousScrollBehavior
    }
  }, [active])
}
