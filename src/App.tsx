import { useState } from 'react'
import { Activity, BarChart3, BookOpen, Waves } from 'lucide-react'
import Simulator from './components/Simulator'
import WhaleCurve from './components/WhaleCurve'
import SDFModule from './components/SDFModule'
import Theory from './components/Theory'

type Tab = 'simulator' | 'whale' | 'sdf' | 'theory'

export default function App() {
  const [tab, setTab] = useState<Tab>('simulator')

  const tabs = [
    { id: 'simulator' as Tab, label: 'Simulator', icon: Activity },
    { id: 'whale' as Tab, label: 'Whale Curve', icon: Waves },
    { id: 'sdf' as Tab, label: 'SDF / Growth-Optimal', icon: BarChart3 },
    { id: 'theory' as Tab, label: 'Theory', icon: BookOpen },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-xl font-bold tracking-tight">Kakutani Lab</h1>
          <p className="text-xs text-slate-400 mt-1">Volatility Drag & Long-Term Valuation</p>
        </div>
        <nav className="space-y-1 flex-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                tab === t.id
                  ? 'bg-sky-600/20 text-sky-400'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <t.icon size={18} />
              {t.label}
            </button>
          ))}
        </nav>
        <div className="text-xs text-slate-500 border-t border-slate-800 pt-4 mt-4">
          Built by Prakhar Gupta
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-6">
        {tab === 'simulator' && <Simulator />}
        {tab === 'whale' && <WhaleCurve />}
        {tab === 'sdf' && <SDFModule />}
        {tab === 'theory' && <Theory />}
      </main>
    </div>
  )
}
