import { useState } from 'react'
import { diodeSweep } from './content.jsx'

// Ideal diode equation with the values extracted in the lab (n = 1.662, I_S = 0.823 nA).
const model = (v) => 0.823e-6 * (Math.exp(v / (1.662 * 0.02585)) - 1) // mA
const W = 720, H = 440, L = 62, R = 20, T = 36, B = 62
const V0 = 0.4, V1 = 0.72, D0 = -2, D1 = Math.log10(20)
const x = (v) => L + ((v - V0) / (V1 - V0)) * (W - L - R)
const y = (i) => T + ((D1 - Math.log10(i)) / (D1 - D0)) * (H - T - B)
const fmt = (i) => (i < 1 ? `${(i * 1000).toFixed(0)} µA` : `${i.toFixed(2)} mA`)
const line = [V0, V1].map((v) => `${x(v)},${y(model(v))}`).join(' ')

export default function DiodeChart() {
  const [on, setOn] = useState(null)
  const nearest = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - box.left) / box.width) * W
    let best = 0
    diodeSweep.forEach(([v], i) => { if (Math.abs(x(v) - px) < Math.abs(x(diodeSweep[best][0]) - px)) best = i })
    setOn(best)
  }
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    setOn((i) => Math.min(diodeSweep.length - 1, Math.max(0, (i ?? -1) + step)))
  }
  const p = on === null ? null : diodeSweep[on]
  return (
    <figure className="figure chart">
      <div className="chart-legend">
        <span><i className="key-dot" />Measured</span>
        <span><i className="key-line" />Ideal diode equation, using my extracted values</span>
      </div>
      <div className="chart-plot">
        <svg
          viewBox={`0 0 ${W} ${H}`} role="img" tabIndex={0}
          aria-label="Diode current against voltage on a log scale. Measured points follow the ideal line in the middle and fall below it above about 0.65 volts."
          onPointerMove={nearest} onPointerDown={nearest} onPointerLeave={() => setOn(null)} onKeyDown={onKey} onBlur={() => setOn(null)}
        >
          {[0.01, 0.1, 1, 10].map((i) => (
            <g key={i}>
              <line className="grid" x1={L} x2={W - R} y1={y(i)} y2={y(i)} />
              <text x={L - 10} y={y(i) + 5} textAnchor="end">{i}</text>
            </g>
          ))}
          {[0.4, 0.5, 0.6, 0.7].map((v) => <text key={v} x={x(v)} y={H - B + 26} textAnchor="middle">{v.toFixed(1)}</text>)}
          <text x={L} y={18}>Current (mA, log scale)</text>
          <text x={W - R} y={H - 6} textAnchor="end">Diode voltage (V)</text>
          {p && <line className="cross" x1={x(p[0])} x2={x(p[0])} y1={T} y2={H - B} />}
          <polyline className="model" points={line} />
          {diodeSweep.map(([v, i], k) => <circle key={v} className="dot" cx={x(v)} cy={y(i)} r={k === on ? 7 : 5} />)}
        </svg>
        {p && (
          <div className="chart-tip" style={{ left: `${(x(p[0]) / W) * 100}%` }} data-side={p[0] > 0.57 ? 'left' : 'right'}>
            <span className="tip-x">{p[0].toFixed(3)} V</span>
            <span><i className="key-dot" /><strong>{fmt(p[1])}</strong> measured</span>
            <span><i className="key-line" /><strong>{fmt(model(p[0]))}</strong> ideal</span>
          </div>
        )}
      </div>
      <figcaption>
        <span className="mono">1N4148 forward sweep</span>
        The upper 13 of 20 points. Below about 0.4 V the current was too small to measure well.
        <details>
          <summary>Show the numbers</summary>
          <table className="data-table">
            <thead><tr><th>Voltage</th><th>Measured</th><th>Ideal</th></tr></thead>
            <tbody>{diodeSweep.map(([v, i]) => <tr key={v}><td>{v.toFixed(3)} V</td><td>{fmt(i)}</td><td>{fmt(model(v))}</td></tr>)}</tbody>
          </table>
        </details>
      </figcaption>
    </figure>
  )
}
