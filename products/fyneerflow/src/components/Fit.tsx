import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Renders children at a fixed design width and scales them to fit the
 * parent's width, so mockups keep exact proportions at any size.
 */
export function Fit({ w, children, className = '' }: { w: number; children: ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(1)
  const [h, setH] = useState<number | undefined>(undefined)
  useLayoutEffect(() => {
    const o = outer.current!
    const i = inner.current!
    const measure = () => {
      const sc = o.clientWidth / w
      setS(sc)
      setH(i.offsetHeight * sc)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(o)
    ro.observe(i)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={outer} className={`fit ${className}`} style={{ height: h }}>
      <div ref={inner} style={{ width: w, transform: `scale(${s})`, transformOrigin: '0 0' }}>
        {children}
      </div>
    </div>
  )
}
