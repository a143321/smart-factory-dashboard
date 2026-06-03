import { useState } from 'react'
import { LayoutDashboard, Activity, Settings, Bell, Search, Cpu, Menu, AlertTriangle, Bot, User } from 'lucide-react'
import { OverviewCards } from './components/OverviewCards'
import { LiveTelemetryChart } from './components/LiveTelemetryChart'
import { useTelemetryData } from './hooks/useTelemetryData'
import { AICopilotModal } from './components/AICopilotModal'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const { data, isSimulatingAnomaly, triggerAnomaly } = useTelemetryData()
  const [isCopilotOpen, setIsCopilotOpen] = useState(false)

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[260px] h-full p-6 flex flex-col border-r border-white/10 bg-slate-900/80 backdrop-blur-xl z-10">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <Cpu color="white" size={24} />
          </div>
          <div>
            <h2 className="text-lg font-heading m-0">SmartFactory</h2>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          <button 
            className={`btn justify-start py-3 px-4 ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button 
            className={`btn justify-start py-3 px-4 ${activeTab === 'machines' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('machines')}
          >
            <Activity size={20} />
            <span>Machines</span>
          </button>
          <button 
            className={`btn justify-start py-3 px-4 ${activeTab === 'settings' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>
        
        <div className="mt-auto p-5 bg-white/5 rounded-xl border border-white/10">
          <h4 className="text-sm mb-2 text-slate-100">System Status</h4>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="status-indicator status-running"></span>
            All systems operational
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-4">
            <button className="btn btn-ghost p-2">
              <Menu size={24} />
            </button>
            <div className="glass-panel flex items-center py-2 px-4 gap-2 rounded-full w-[300px]">
              <Search size={18} className="text-slate-500" />
              <input 
                type="text" 
                placeholder="Search machines..." 
                className="bg-transparent border-none outline-none text-slate-100 w-full text-sm"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="btn btn-ghost p-2 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center border border-white/10 text-slate-300">
                <User size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Operator 01</span>
                <span className="text-xs text-slate-500">Admin</span>
              </div>
            </div>
          </div>
        </header>

        {isSimulatingAnomaly && (
          <div className="py-3 px-8 bg-red-500/20 border-b border-red-500 flex items-center justify-between animate-[fadeIn_0.3s_ease]">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-red-500 status-error rounded-full" size={20} />
              <span className="text-slate-100 font-medium">Critical Anomaly Detected: Machine 01 Spindle Overload</span>
            </div>
            <button className="btn btn-primary bg-red-500 shadow-none px-4 py-1.5" onClick={() => setIsCopilotOpen(true)}>
              <Bot size={16} /> Ask AI Copilot
            </button>
          </div>
        )}

        {/* Dashboard Area */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-heading mb-2">Factory Overview</h1>
              <p className="text-slate-400">Monitor all machines and detect anomalies in real-time.</p>
            </div>
            <button className="btn btn-primary" onClick={triggerAnomaly} disabled={isSimulatingAnomaly}>
              {isSimulatingAnomaly ? 'Anomaly Active' : 'Simulate Anomaly'}
            </button>
          </div>

          <OverviewCards />
          <LiveTelemetryChart data={data} />
        </div>
      </main>

      <AICopilotModal 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)} 
      />
    </div>
  )
}

export default App
