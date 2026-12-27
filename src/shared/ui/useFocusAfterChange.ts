import { useEffect, useRef } from 'react'

export function useFocusAfterChange<T extends HTMLElement>(deps: unknown[]) {
  const ref = useRef<T>(null)
  const pending = useRef(false)

  useEffect(() => {
    if (!pending.current) return
    pending.current = false
    ref.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return {
    ref,
    requestFocus: () => {
      pending.current = true
    },
  }
}
