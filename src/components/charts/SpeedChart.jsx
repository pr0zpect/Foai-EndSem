import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import useStore from '../../context/useStore';

export default function SpeedChart() {
  const { speedHistory, darkMode } = useStore();

  const textColor = darkMode ? '#94a3b8' : '#64748b';
  const gridColor = darkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)';

  return (
    <div className="w-full h-full min-h-[250px] pt-4 pr-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={speedHistory} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke={textColor} 
            fontSize={9} 
            tickLine={false} 
            axisLine={false}
            dy={10}
            angle={-45}
            textAnchor="end"
          />
          <YAxis 
            stroke={textColor} 
            fontSize={9} 
            tickLine={false} 
            axisLine={false}
            domain={['dataMin - 100', 'dataMax + 100']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: darkMode ? '#1e293b' : '#ffffff',
              border: 'none',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              fontSize: '10px',
              fontWeight: 'bold',
              color: darkMode ? '#ffffff' : '#0f172a'
            }}
            itemStyle={{ color: '#d9534f' }}
            cursor={{ stroke: '#d9534f', strokeWidth: 1, strokeDasharray: '5 5' }}
          />
          <Line 
            type="monotone" 
            dataKey="speed" 
            stroke="#d9534f" 
            strokeWidth={3} 
            dot={{ r: 3, fill: '#d9534f', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
