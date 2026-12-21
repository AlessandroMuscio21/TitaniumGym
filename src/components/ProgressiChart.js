'use client'

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'

export default function ProgressiChart({ dati }) {
  if (!dati || dati.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 text-slate-400">
        Nessun dato disponibile per il grafico
      </div>
    )
  }

  return (
    <div className="h-80 w-full bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-4 ml-2">Andamento Peso Corporeo</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dati} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPeso" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="data_formattata" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            domain={['dataMin - 2', 'dataMax + 2']} // Adatta la scala al peso dell'utente
            unit="kg"
          />
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
          />
          <Area 
            type="monotone" 
            dataKey="peso_corporeo" 
            stroke="#4f46e5" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorPeso)" 
            name="Peso"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}