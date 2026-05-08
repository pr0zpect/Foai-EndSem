import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import useStore from '../../context/useStore';

export default function SpeedChart() {
  const { speedHistory, darkMode } = useStore();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-900 p-4 border border-mission-red rounded-2xl shadow-elevated">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mb-1 uppercase tracking-widest">{label}</p>
          <p className="text-base font-black text-mission-red">{payload[0].value.toLocaleString()} km/h</p>
        </div>
      );
    }
    return null;
  };

  const gridColor = darkMode ? '#1e293b' : '#f1f5f9';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={speedHistory} margin={{ top: 20, right: 20, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={true} />
          <XAxis 
            dataKey="time" 
            angle={-45} 
            textAnchor="end" 
            interval={2}
            tick={{ fontSize: 10, fill: textColor, fontWeight: 700 }}
            height={80}
            stroke={gridColor}
          />
          <YAxis 
            domain={['dataMin - 100', 'dataMax + 100']} 
            tick={{ fontSize: 10, fill: textColor, fontWeight: 700 }}
            width={60}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="top" 
            align="right" 
            wrapperStyle={{ top: -20, right: 0 }}
            formatter={() => (
              <span className="px-4 py-1.5 border-2 border-mission-red text-mission-red text-[11px] font-black rounded-full uppercase tracking-widest bg-white dark:bg-slate-900 shadow-sm">
                ISS Velocity Trend
              </span>
            )}
            iconType="none"
          />
          <Line 
            type="monotone" 
            dataKey="speed" 
            stroke="#d9534f" 
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#d9534f', stroke: '#fff', strokeWidth: 3 }}
            animationDuration={2000}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
