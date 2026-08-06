import { useEffect, useRef, useState } from 'react'

/**
 * Contador animado 0 → target al entrar en viewport (patrón de stats
 * premium, p. ej. vividdental.ca). Duración ~900ms, easing ease-out.
 * Con prefers-reduced-motion muestra el valor final de inmediato.
 * Devuelve una callback ref para el elemento a observar.
 *
 * Nota: la animación se dispara UNA sola vez (startedRef); `value` no puede
 * ser dependencia del efecto o cada frame recrearía el observer y la
 * animación se reiniciaría en loop.
 */
export function useCountUp(target: number, durationMs = 900) {
  const [value, setValue] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? target : 0,
  )
  const [node, setNode] = useState<HTMLSpanElement | null>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!node || startedRef.current) return
    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) return
        startedRef.current = true
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(Math.round(eased * target))
          if (progress < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [node, target, durationMs])

  return { observe: setNode, value }
}
