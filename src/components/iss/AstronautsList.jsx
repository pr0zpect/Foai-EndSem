import { useEffect } from 'react';
import { motion } from 'framer-motion';
import useStore from '../../context/useStore';
import { fetchAstronauts } from '../../services/issService';
import { Users } from 'lucide-react';

export default function AstronautsList() {
  const { astronauts, setAstronauts } = useStore();

  useEffect(() => {
    const getAstros = async () => {
      try {
        const data = await fetchAstronauts();
        setAstronauts(data.people);
      } catch (error) {
        console.error(error);
      }
    };
    getAstros();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-900 dark:bg-white rounded-lg">
          <Users className="w-5 h-5 text-white dark:text-slate-900" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Live Crew</h3>
        <span className="px-2 py-0.5 bg-mission-red text-white text-[10px] rounded-full font-bold">
          {astronauts.length}
        </span>
      </div>
      
      <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
        {astronauts.map((astro, idx) => (
          <motion.div
            key={astro.name}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:border-mission-red transition-all group shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-lg font-bold text-slate-900 dark:text-white group-hover:bg-mission-red group-hover:text-white transition-all">
              {astro.name.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{astro.name}</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold">Station: {astro.craft}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
