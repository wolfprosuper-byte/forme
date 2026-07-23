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

export function useLockBody(active: boolean, scrollableSelector?: string) {
  useEffect(() => {
    if (!active) return

    const scrollX = window.scrollX
    const scrollY = window.scrollY
    const root = document.documentElement
    const body = document.body
    const previousRoot = {
      overscrollBehavior: root.style.overscrollBehavior,
    }
    const previousBody = {
      overscrollBehavior: body.style.overscrollBehavior,
    }
    let previousTouchY: number | null = null

    Object.assign(root.style, {
      overscrollBehavior: 'none',
    })
    Object.assign(body.style, {
      overscrollBehavior: 'none',
    })

    const findScrollable = (target: EventTarget | null) => {
      if (!scrollableSelector || !(target instanceof Element)) return null
      return target.closest<HTMLElement>(scrollableSelector)
    }

    const shouldContainScroll = (element: HTMLElement | null, deltaY: number) => {
      if (!element || element.scrollHeight <= element.clientHeight) return true
      const atTop = element.scrollTop <= 0
      const atBottom = element.scrollTop + element.clientHeight >= element.scrollHeight - 1
      return (atTop && deltaY > 0) || (atBottom && deltaY < 0)
    }

    const onTouchStart = (event: TouchEvent) => {
      previousTouchY = event.touches[0]?.clientY ?? null
    }

    const onTouchMove = (event: TouchEvent) => {
      const touchY = event.touches[0]?.clientY
      if (touchY == null) return
      const deltaY = previousTouchY == null ? 0 : touchY - previousTouchY
      previousTouchY = touchY

      const target = event.target
      if (target instanceof HTMLInputElement && target.type === 'range') return
      if (shouldContainScroll(findScrollable(target), deltaY)) event.preventDefault()
    }

    const onWheel = (event: WheelEvent) => {
      if (shouldContainScroll(findScrollable(event.target), -event.deltaY)) event.preventDefault()
    }

    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('wheel', onWheel)
      Object.assign(root.style, previousRoot)
      Object.assign(body.style, previousBody)
      if (Math.abs(window.scrollX - scrollX) > 1 || Math.abs(window.scrollY - scrollY) > 1) {
        const previousScrollBehavior = document.documentElement.style.scrollBehavior
        document.documentElement.style.scrollBehavior = 'auto'
        window.scrollTo({ left: scrollX, top: scrollY, behavior: 'auto' })
        document.documentElement.style.scrollBehavior = previousScrollBehavior
      }
    }
  }, [active, scrollableSelector])
}
