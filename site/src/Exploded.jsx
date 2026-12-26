import { useEffect, useRef, useState } from 'react'

// The V11 lock coming apart, as 24 rendered frames from thebetterkey.com. It opens when
// `open` is true and closes when it is not. Frames are only fetched once `load` or `open`
// is true. With reduced motion it simply shows the first or last frame.
const FRAMES = 24
const PLAY_MS = 1500
const SIZE = { wide: [1640, 1000], tall: [840, 1200] }
const src = (view, i) => `/media/exploded/${view}-${String(i).padStart(2, '0')}.webp`

export default function Exploded({ view, open, load, alt = '' }) {
  const canvasRef = useRef(null)
  const images = useRef([])
  const at = useRef(0)
  const [ready, setReady] = useState(false)
  const [w, h] = SIZE[view]
  const wanted = load || open

  useEffect(() => {
    if (!wanted) return undefined
    let live = true
    // Ends first, so there is always something sensible to show on a slow connection.
    const order = [0, FRAMES - 1, 12, 6, 18, ...Array.from({ length: FRAMES }, (_, i) => i)]
    images.current = []
    setReady(false)
    const waits = [...new Set(order)].map((i) => {
      const im = new Image()
      images.current[i] = im
      im.src = src(view, i)
      return im.decode().then(() => { im.ready = true }, () => {})
    })
    // Start when everything is in, or after a moment if the first and last frames are.
    const start = () => { if (live) setReady(true) }
    Promise.all(waits).then(start)
    Promise.all([waits[0], waits[1], new Promise((r) => { setTimeout(r, 1200) })]).then(start)
    return () => { live = false }
  }, [wanted, view])

  useEffect(() => {
    if (!ready) return undefined
    const draw = () => {
      const want = Math.round(at.current)
      let best = null
      images.current.forEach((im, i) => { if (im.ready && (best === null || Math.abs(i - want) < Math.abs(best - want))) best = i })
      if (best !== null) canvasRef.current?.getContext('2d').drawImage(images.current[best], 0, 0, w, h)
    }
    const goal = open ? FRAMES - 1 : 0
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      at.current = goal
      draw()
      return undefined
    }
    const from = at.current
    const length = (PLAY_MS * Math.abs(goal - from)) / (FRAMES - 1)
    let raf = 0
    let began = 0
    const tick = (now) => {
      began ||= now
      const t = length ? Math.min(1, (now - began) / length) : 1
      at.current = from + (goal - from) * (t * t * (3 - 2 * t))
      draw()
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [open, w, h, ready])

  return (
    <div className="exploded">
      <img src={src(view, 0)} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
      <canvas ref={canvasRef} width={w} height={h} aria-hidden="true" />
    </div>
  )
}
