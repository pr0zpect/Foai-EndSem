import { motion } from 'framer-motion';
import useStore from '../../context/useStore';

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useStore();

  return (
    <div className="py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-mission-blue dark:text-primary-400 font-black uppercase tracking-[0.2em] text-xs mb-2">
            MISSION CONTROL DASHBOARD
          </p>
          <h1 className="text-4xl md:text-6xl text-slate-900 dark:text-white font-black leading-tight">
            Real-Time ISS and <br/> News Intelligence
          </h1>
        </div>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleDarkMode();
          }}
          className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 shadow-xl min-w-[180px]"
        >
          {darkMode ? 'Switch to Light' : 'Switch to Dark'}
        </button>
      </div>
    </div>
  );
}
