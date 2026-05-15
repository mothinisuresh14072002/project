import { useState, useEffect } from 'react'

interface Alert {
  id: number;
  type: string;
  location: string;
  time: string;
  severity: string;
}

function App() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/alerts')
      .then(res => res.json())
      .then(data => {
        setAlerts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch alerts:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-100 p-6 md:p-10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px]"></div>
      </div>

      <header className="relative mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 z-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              VisionOps AI
            </h1>
          </div>
          <p className="text-slate-400 font-medium ml-13 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Real-time CCTV Intelligence Dashboard
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-2 rounded-2xl shadow-xl">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-bold text-green-400 uppercase tracking-wider">System Online</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-700/50 border border-slate-600/50 flex items-center justify-center cursor-pointer hover:bg-slate-700 transition-colors">
            <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      </header>

      <main className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        {/* Main Camera Feed Section */}
        <div className="lg:col-span-8 space-y-6">
          <div className="group relative aspect-video bg-slate-900 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden ring-1 ring-slate-700/50">
            {/* Camera Overlay */}
            <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
              <div className="bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-[0.2em] shadow-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                Live Feed
              </div>
              <div className="bg-slate-900/80 backdrop-blur-sm text-slate-300 text-[10px] font-bold px-2.5 py-1 rounded-md border border-slate-700/50 uppercase tracking-wider">
                Cam-01 • Entrance
              </div>
            </div>

            <div className="absolute top-6 right-6 z-20">
              <div className="bg-slate-900/80 backdrop-blur-sm text-slate-400 text-[10px] font-mono px-2.5 py-1 rounded-md border border-slate-700/50">
                1080p • 60fps
              </div>
            </div>

            {/* Fake Feed Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-40 grayscale-[0.5]">
              <div className="w-16 h-16 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="mt-4 text-slate-400 font-mono text-sm tracking-widest uppercase">Initializing Neural Stream...</p>
            </div>

            {/* Scanning Effect Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

            {/* Bottom Controls */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                  </button>
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  LATENCY: 24ms • PACKETS: 0% LOSS
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Persons', value: '12', color: 'blue' },
              { label: 'Vehicles', value: '4', color: 'purple' },
              { label: 'Anomalies', value: '0', color: 'green' }
            ].map((stat, i) => (
              <div key={i} className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 p-4 rounded-2xl hover:bg-slate-800/50 transition-all cursor-default">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Alerts Section */}
        <div className="lg:col-span-4 h-full">
          <div className="bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-[2rem] p-6 flex flex-col h-[600px] shadow-2xl sticky top-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
                Live Intelligence
              </h2>
              <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded-lg border border-blue-500/20">
                {alerts.length} NEW
              </span>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-20 bg-slate-700/20 rounded-2xl animate-pulse"></div>
                  ))}
                </div>
              ) : alerts.length > 0 ? (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`group relative bg-slate-700/20 hover:bg-slate-700/40 p-4 rounded-2xl border border-slate-700/50 transition-all cursor-pointer hover:translate-x-1 ${alert.severity === 'warning' ? 'border-l-4 border-l-yellow-500' : 'border-l-4 border-l-blue-500'
                      }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-sm font-bold text-slate-100">{alert.type}</p>
                      <p className="text-[10px] font-mono text-slate-500">{alert.time}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {alert.location}
                    </div>
                    <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 opacity-50">
                  <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm">No activity monitored</p>
                </div>
              )}
            </div>

            <button className="mt-auto w-full py-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 text-xs font-bold uppercase tracking-widest transition-colors border border-slate-600/50 text-slate-300">
              View All History
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
