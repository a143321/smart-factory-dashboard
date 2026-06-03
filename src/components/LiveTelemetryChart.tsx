import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { TelemetryDataPoint } from '../hooks/useTelemetryData';

interface Props {
  data: TelemetryDataPoint[];
}

export function LiveTelemetryChart({ data }: Props) {
  return (
    <div className="glass-panel p-6 min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-medium m-0">Live Telemetry</h3>
          <p className="text-sm text-slate-400 m-0">M-01 Spindle Motor (Updates every 2s)</p>
        </div>
        <div className="flex gap-4 text-xs font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span> Temperature (°C)
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.5)]"></span> Vibration (G)
          </div>
        </div>
      </div>
      
      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="rgba(255,255,255,0.4)" 
              fontSize={12} 
              tickMargin={10} 
            />
            <YAxis 
              yAxisId="temp" 
              stroke="rgba(255,255,255,0.4)" 
              fontSize={12} 
              domain={[20, 100]} 
            />
            <YAxis 
              yAxisId="vib" 
              orientation="right" 
              stroke="rgba(255,255,255,0.4)" 
              fontSize={12} 
              domain={[0, 4]} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                borderColor: 'rgba(255,255,255,0.1)',
                borderRadius: '8px',
                backdropFilter: 'blur(8px)'
              }} 
            />
            <Legend wrapperStyle={{ display: 'none' }} />
            <Line 
              yAxisId="temp" 
              type="monotone" 
              dataKey="temperature" 
              stroke="#3b82f6" 
              strokeWidth={2} 
              dot={false}
              isAnimationActive={false}
            />
            <Line 
              yAxisId="vib" 
              type="monotone" 
              dataKey="vibration" 
              stroke="#06b6d4" 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
