import { useState, useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import { solveGrowthOptimal, simulateCumulativeProduct, type MarketParams } from '../lib/sdf'

export default function SDFModule() {
  const [rf, setRf] = useState(1.0)
  const [yUp, setYUp] = useState(1.4)
  const [yDown, setYDown] = useState(0.7)
  const [pUp, setPUp] = useState(0.5)
  const [t, setT] = useState(50)
  const [seed] = useState(42)

  const params: MarketParams = { rf, yUp, yDown, pUp }
  const piStar = useMemo(() => solveGrowthOptimal(params), [params])

  const paths = useMemo(
    () => simulateCumulativeProduct(t, piStar, params, seed, 20),
    [t, piStar, params, seed]
  )

  // Average across paths for display
  const chartData = useMemo(() => {
    if (paths.length === 0) return []
    const data = []
    for (let s = 0; s <= t; s++) {
      let opt = 0, bond = 0, risky = 0
      for (const p of paths) {
        opt += p[s].optimal
        bond += p[s].bond
        risky += p[s].risky
      }
      const n = paths.length
      data.push({
        time: s,
        optimal: opt / n,
        bond: bond / n,
        risky: risky / n,
      })
    }
    return data
  }, [paths, t])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">SDF / Growth-Optimal Portfolio</h2>
        <p className="text-slate-400 text-sm mt-1">
          The unique asset with V_infinity = 1 is the growth-optimal (log-optimal / numeraire) portfolio satisfying 1 + R_t = 1/M_t a.s.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <label className="block text-sm">
          <span className="text-xs text-slate-400">R_f (gross)</span>
          <input type="number" step="0.01" value={rf} onChange={e => setRf(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5" />
        </label>
        <label className="block text-sm">
          <span className="text-xs text-slate-400">Y up risky</span>
          <input type="number" step="0.01" value={yUp} onChange={e => setYUp(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5" />
        </label>
        <label className="block text-sm">
          <span className="text-xs text-slate-400">Y down risky</span>
          <input type="number" step="0.01" value={yDown} onChange={e => setYDown(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5" />
        </label>
        <label className="block text-sm">
          <span className="text-xs text-slate-400">p up</span>
          <input type="number" step="0.01" min="0" max="1" value={pUp} onChange={e => setPUp(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5" />
        </label>
        <label className="block text-sm">
          <span className="text-xs text-slate-400">Horizon</span>
          <input type="number" min={5} max={200} value={t} onChange={e => setT(+e.target.value)} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded px-3 py-1.5" />
        </label>
      </div>

      <div className="bg-sky-950/40 border border-sky-800 rounded-lg p-4">
        <div className="text-sm">Growth-optimal weight pi* approx <span className="font-mono font-bold text-sky-400">{piStar.toFixed(4)}</span></div>
        <div className="text-xs text-slate-400 mt-1">Maximizes E[log(portfolio gross return)]</div>
      </div>

      <div className="h-96 bg-slate-900 rounded-xl p-4 border border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis scale="log" domain={[0.001, 'auto']} stroke="#94a3b8" />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155' }} />
            <Legend />
            <Line type="monotone" dataKey="optimal" stroke="#22c55e" strokeWidth={2} dot={false} name="Growth-optimal (V=1)" />
            <Line type="monotone" dataKey="bond" stroke="#f59e0b" strokeWidth={2} dot={false} name="Risk-free bond" />
            <Line type="monotone" dataKey="risky" stroke="#ef4444" strokeWidth={2} dot={false} name="Risky asset" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm">
        <strong>Note:</strong> The unique asset with V_infinity = 1 is the growth-optimal / log-optimal / numeraire portfolio, satisfying 1 + R_t = 1 / M_t with probability 1. All other assets have V_infinity = 0 almost surely under the Kakutani dichotomy when the SDF is non-degenerate.
      </div>
    </div>
  )
}
