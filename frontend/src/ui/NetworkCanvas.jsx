import React, { useEffect, useMemo, useRef } from 'react'
import { circularLayout } from '../lib/layout.js'

export default function NetworkCanvas({ network }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const parent = canvas.parentElement
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (!network) {
        ctx.fillStyle = '#94a3b8'
        ctx.font = '16px system-ui'
        ctx.fillText('Generate a network to preview it.', 24, 40)
        return
      }

      const coords = circularLayout(network.nodes, canvas.width, canvas.height)

      // edges
      ctx.strokeStyle = '#64748b'
      ctx.lineWidth = 1
      network.edges.forEach((e) => {
        const a = coords.get(e.src)
        const b = coords.get(e.dst)
        if (!a || !b) return
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      })

      // nodes
      network.nodes.forEach((n) => {
        const p = coords.get(n.id)
        if (!p) return
        ctx.fillStyle = '#f8fafc'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#0b1220'
        ctx.font = '10px system-ui'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(String(n.id), p.x, p.y)
      })
    }

    window.addEventListener('resize', resize)
    resize()
    return () => window.removeEventListener('resize', resize)
  }, [network])

  return <canvas ref={ref} className="canvas" />
}
