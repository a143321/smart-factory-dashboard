import { Activity, Power, Zap, AlertTriangle } from 'lucide-react';

export function OverviewCards() {
  const cards = [
    {
      title: 'Overall Equipment Effectiveness',
      value: '87.4%',
      change: '+2.1%',
      isPositive: true,
      icon: <Activity className="text-cyan-500" size={20} />
    },
    {
      title: 'Active Machines',
      value: '24 / 28',
      change: '4 in maintenance',
      isPositive: false,
      icon: <Power className="text-blue-500" size={20} />
    },
    {
      title: 'Total Power Consumption',
      value: '1,240 kW',
      change: '-5.4%',
      isPositive: true,
      icon: <Zap className="text-amber-500" size={20} />
    },
    {
      title: 'Anomalies Detected',
      value: '2',
      change: 'Requires attention',
      isPositive: false,
      isAlert: true,
      icon: <AlertTriangle className="text-red-500" size={20} />
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards.map((card, idx) => (
        <div 
          key={idx} 
          className={`glass-panel glass-panel-interactive p-6 ${card.isAlert ? 'border-red-500 bg-gradient-to-br from-red-500/10 to-transparent' : ''}`}
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-400 text-sm m-0 font-medium">{card.title}</h3>
            <div className="p-2 bg-slate-800/50 rounded-lg">
              {card.icon}
            </div>
          </div>
          <div className="text-3xl font-semibold font-heading text-slate-100 mb-2">
            {card.value}
          </div>
          <div className={`text-sm flex items-center gap-1 ${card.isAlert ? 'text-red-500' : (card.isPositive ? 'text-emerald-500' : 'text-slate-400')}`}>
            {card.change}
          </div>
        </div>
      ))}
    </div>
  );
}
