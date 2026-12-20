import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { simulatePaths, fairCoinDist, crossSectionalHistogram } from '../lib/simulation'

export default function WhaleCurve() {
  const [nPaths, setNPaths] = useState(2000)
  const [t, setT] = useState(100)
  const [seed, setSeed] = useState(42)

  const dist = fairCoinDist()
  const result = useMemo(() => simulatePaths(nPaths, t, dist, seed), [nPaths, t, seed])

  const finals = result.paths.map(p => p[t])
  const hist = useMemo(() => crossSectionalHistogram(finals, 50), [finals])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Whale Curve</h2>
        <p className="text-slate-400 text-sm mt-1">
          Cross-sectional distribution of terminal wealth X_t. Mass near 0 with an extreme right tail that carries the expectation.
        </p>
      </div>

      <div className="flex gap-4">
        <label className="block">
          <span className="text-xs text-slate-400">Paths</span>
          <input type="number" min={100} max={10000} value={nPaths} onChange={e => setNPaths(+e.target.value)} className="w-32 mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm" />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">Horizon t</span>
          <input type="number" min={10} max={200} value={t} onChange={e => setT(+e.target.value)} className="w-32 mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm" />
        </label>
      </div>

      <div className="h-96 bg-slate-900 rounded-xl p-4 border border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={hist}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="bin" scale="log" domain={['auto', 'auto']} stroke="#94a3b8" tickFormatter={(v) => v.toExponential(1)} />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155' }} formatter={(v: any) => [v, 'Count']} labelFormatter={(l) => `Wealth ≈ ${Number(l).toExponential(2)}`} />
            <Bar dataKey="count" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="text-sm text-slate-300 bg-slate-900 border border-slate-800 rounded-xl p-4">
        The expectation E[X_t] = 1 is carried by a vanishingly small fraction of jackpot paths. Almost all mass concentrates near zero as t grows, illustrating why long-dated assets are priced by rare extreme outcomes.
      </div>
    </div>
  )
}
