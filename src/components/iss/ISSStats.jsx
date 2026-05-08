import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Zap, Navigation, MapPin } from 'lucide-react';
import useStore from '../../context/useStore';

export default function ISSStats() {
  const { currentISSPosition, previousPositions, nearestPlace } = useStore();

  const stats = [
    {
      label: 'Latitude',
      value: currentISSPosition?.latitude.toFixed(3) || '0.000',
      icon: <Navigation className="w-4 h-4" />,
      color: 'text-mission-red'
    },
    {
      label: 'Longitude',
      value: currentISSPosition?.longitude.toFixed(3) || '0.000',
      icon: <Globe className="w-4 h-4" />,
      color: 'text-mission-blue'
    },
    {
      label: 'Speed',
      value: '27,600',
      unit: 'km/h',
      icon: <Zap className="w-4 h-4" />,
      color: 'text-amber-500'
    },
    {
      label: 'Positions',
      value: previousPositions.length,
      unit: 'Tracked',
      icon: <MapPin className="w-4 h-4" />,
      color: 'text-emerald-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Nearest Place Banner */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 transition-colors">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Nearest Mission Location</p>
        <p className="text-sm font-bold truncate text-slate-900 dark:text-white">
          {nearestPlace || 'Detecting Orbital Sector...'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, idx) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 transition-colors flex flex-col gap-2"
          >
            <div className={`flex items-center gap-2 ${stat.color}`}>
              {stat.icon}
              <span className="text-[9px] font-black uppercase tracking-widest opacity-80">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black tabular-nums text-slate-900 dark:text-white">{stat.value}</span>
              {stat.unit && <span className="text-[9px] font-bold text-slate-400 uppercase">{stat.unit}</span>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
