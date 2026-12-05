import { useEffect, useRef } from 'react'

// Shared overlay behaviour: close on Escape, lock scroll, move focus in,
// restore focus on unmount. Runs once on mount by design.
export function useOverlay(onClose, ref) {
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const prevFocus = document.activeElement
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      const el = ref?.current?.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      el?.focus()
    }, 30)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      clearTimeout(t)
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
