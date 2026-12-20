import { useState, useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import { simulatePaths, fairCoinDist, type TwoPointDist } from '../lib/simulation'

export default function Simulator() {
  const [nPaths, setNPaths] = useState(200)
  const [t, setT] = useState(50)
  const [seed, setSeed] = useState(42)
  const [logScale, setLogScale] = useState(false)
  const [custom, setCustom] = useState(false)
  const [yUp, setYUp] = useState(1.5)
  const [yDown, setYDown] = useState(0.5)
  const [pUp, setPUp] = useState(0.5)

  const dist: TwoPointDist = custom
    ? { yUp, yDown, pUp }
    : fairCoinDist()

  const result = useMemo(
    () => simulatePaths(nPaths, t, dist, seed),
    [nPaths, t, dist, seed]
  )

  // Prepare chart data: average a few paths + expected + median proxy
  const chartData = useMemo(() => {
    const data: any[] = []
    for (let s = 0; s <= t; s++) {
      const point: any = { time: s, expected: 1 }
      // show first 20 paths or less
      const show = Math.min(20, result.paths.length)
      for (let i = 0; i < show; i++) {
        point[`path${i}`] = result.paths[i][s]
      }
      // median path approximation: geometric
      const geo = Math.pow(dist.yUp, dist.pUp) * Math.pow(dist.yDown, 1 - dist.pUp)
      point.median = Math.pow(geo, s)
      data.push(point)
    }
    return data
  }, [result, t, dist])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Kakutani Simulator</h2>
        <p className="text-slate-400 text-sm mt-1">
          Non-negative martingale with E[X_t] = 1 for all t, yet almost every path → 0 when a = E[√Y] &lt; 1.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <label className="block">
          <span className="text-xs text-slate-400">Paths</span>
          <input type="number" min={10} max={5000} value={nPaths} onChange={e => setNPaths(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm" />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">Horizon t</span>
          <input type="number" min={2} max={200} value={t} onChange={e => setT(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm" />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">Seed</span>
          <input type="number" value={seed} onChange={e => setSeed(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm" />
        </label>
        <label className="flex items-end gap-2 pb-1.5">
          <input type="checkbox" checked={logScale} onChange={e => setLogScale(e.target.checked)} />
          <span className="text-sm">Log scale</span>
        </label>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={custom} onChange={e => setCustom(e.target.checked)} />
          <span className="text-sm">Custom two-point distribution</span>
        </label>
        {custom && (
          <div className="flex gap-3 text-sm">
            <label>Y↑ <input type="number" step="0.01" value={yUp} onChange={e => setYUp(+e.target.value)} className="w-20 bg-slate-800 border border-slate-700 rounded px-2 py-1" /></label>
            <label>Y↓ <input type="number" step="0.01" value={yDown} onChange={e => setYDown(+e.target.value)} className="w-20 bg-slate-800 border border-slate-700 rounded px-2 py-1" /></label>
            <label>p↑ <input type="number" step="0.01" min="0" max="1" value={pUp} onChange={e => setPUp(+e.target.value)} className="w-20 bg-slate-800 border border-slate-700 rounded px-2 py-1" /></label>
          </div>
        )}
      </div>

      <div className="h-96 bg-slate-900 rounded-xl p-4 border border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis scale={logScale ? 'log' : 'linear'} domain={logScale ? [0.001, 'auto'] : [0, 'auto']} stroke="#94a3b8" />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155' }} />
            <Legend />
            <Line type="monotone" dataKey="expected" stroke="#38bdf8" strokeWidth={2} dot={false} name="E[X_t] = 1" />
            <Line type="monotone" dataKey="median" stroke="#f97316" strokeWidth={2} dot={false} name="Typical (geo mean)" />
            {Array.from({ length: Math.min(8, result.paths.length) }).map((_, i) => (
              <Line key={i} type="monotone" dataKey={`path${i}`} stroke="#64748b" strokeWidth={1} dot={false} name={`Path ${i+1}`} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: 'E[X_t]', value: result.eXt.toFixed(4) },
          { label: 'Median X_t', value: result.median.toFixed(6) },
          { label: 'P(X_t < 0.01)', value: (result.pLt001 * 100).toFixed(1) + '%' },
          { label: 'P(X_t > 10)', value: (result.pGt10 * 100).toFixed(2) + '%' },
          { label: 'a = E[√Y]', value: result.a.toFixed(4) },
          { label: 'a^t', value: result.aPowT.toExponential(2) },
        ].map((s) => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-lg p-3">
            <div className="text-xs text-slate-400">{s.label}</div>
            <div className="text-lg font-mono font-semibold">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm space-y-2">
        <p><strong>Key formulas:</strong></p>
        <p>• E[X_t] = ∏ E[Y_i] = 1 (martingale)</p>
        <p>• E[√X_t] = a^t where a = E[√Y] ≤ 1 (Jensen)</p>
        <p>• If a &lt; 1 then X_∞ = 0 almost surely (Kakutani dichotomy)</p>
        <p>• Volatility drag: 1.5 × 0.5 = 0.75 → geometric mean &lt; 1</p>
      </div>
    </div>
  )
}
