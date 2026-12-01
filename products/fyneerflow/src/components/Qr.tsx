import { useMemo } from 'react'
import qrcode from 'qrcode-generator'

/** Draws a QR code as inline SVG for a real URL. Used only when a store link has been configured. */
export function Qr({ value, label }: { value: string; label: string }) {
  const svg = useMemo(() => {
    const q = qrcode(0, 'M')
    q.addData(value)
    q.make()
    return q.createSvgTag({ cellSize: 6, margin: 2, scalable: true })
  }, [value])
  return <div className="qr" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />
}
