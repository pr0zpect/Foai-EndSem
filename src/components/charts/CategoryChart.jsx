import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import useStore from '../../context/useStore';
import toast from 'react-hot-toast';

export default function CategoryChart() {
  const { news, newsCategories, setSelectedCategory } = useStore();

  // In this demo, we'll assign weights to categories for visualization
  // since we usually fetch one category at a time.
  const data = newsCategories.map((cat, index) => ({
    name: cat,
    value: 10 + (index * 5) // Representative data for distribution
  }));

  const COLORS = ['#337ab7', '#d9534f', '#2d2d2d', '#7c7c7c'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg">
          <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">{payload[0].name}</p>
          <p className="text-[10px] text-slate-500 font-bold">Category Distribution</p>
        </div>
      );
    }
    return null;
  };

  const handleClick = (entry) => {
    setSelectedCategory(entry.name);
    toast.success(`Filtering news: ${entry.name}`);
  };

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={90}
            paddingAngle={8}
            dataKey="value"
            onClick={handleClick}
            style={{ cursor: 'pointer' }}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[index % COLORS.length]} 
                stroke="none"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={40} 
            formatter={(value) => (
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest">
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
