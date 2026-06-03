import { useState, useEffect } from 'react';

export type TelemetryDataPoint = {
  time: string;
  temperature: number;
  vibration: number;
  spindleLoad: number;
};

export function useTelemetryData(maxDataPoints: number = 20) {
  const [data, setData] = useState<TelemetryDataPoint[]>([]);
  const [isSimulatingAnomaly, setIsSimulatingAnomaly] = useState(false);

  useEffect(() => {
    // Initial data generation
    const initialData: TelemetryDataPoint[] = [];
    const now = new Date();
    for (let i = maxDataPoints; i > 0; i--) {
      const t = new Date(now.getTime() - i * 2000);
      initialData.push({
        time: t.toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
        temperature: 40 + Math.random() * 5,
        vibration: 0.5 + Math.random() * 0.2,
        spindleLoad: 60 + Math.random() * 10,
      });
    }
    setData(initialData);
  }, [maxDataPoints]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) => {
        const now = new Date();
        const newPoint: TelemetryDataPoint = {
          time: now.toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
          temperature: isSimulatingAnomaly ? 75 + Math.random() * 15 : 40 + Math.random() * 5,
          vibration: isSimulatingAnomaly ? 2.5 + Math.random() * 1.0 : 0.5 + Math.random() * 0.2,
          spindleLoad: isSimulatingAnomaly ? 95 + Math.random() * 10 : 60 + Math.random() * 10,
        };
        const newData = [...currentData, newPoint];
        if (newData.length > maxDataPoints) {
          newData.shift();
        }
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isSimulatingAnomaly, maxDataPoints]);

  const triggerAnomaly = () => {
    setIsSimulatingAnomaly(true);
    // Auto reset after 10 seconds for demo purposes
    setTimeout(() => {
      setIsSimulatingAnomaly(false);
    }, 10000);
  };

  return { data, isSimulatingAnomaly, triggerAnomaly };
}
