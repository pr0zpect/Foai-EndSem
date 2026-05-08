import React from 'react';
import ISSMap from '../components/iss/ISSMap';
import ISSStats from '../components/iss/ISSStats';
import NewsGrid from '../components/news/NewsGrid';
import SpeedChart from '../components/charts/SpeedChart';
import CategoryChart from '../components/charts/CategoryChart';
import AstronautsList from '../components/iss/AstronautsList';
import Chatbot from '../components/chatbot/Chatbot';
import Navbar from '../components/ui/Navbar';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12 transition-colors duration-300">
      <Navbar />
      
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mt-12">
        {/* LEFT COLUMN - Mission Core (Map & News) */}
        <div className="xl:col-span-8 space-y-6">
          {/* Section 1: ISS Live Tracking (Interactive Map) - SMALLER HEIGHT */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-sm flex flex-col min-h-[450px]">
            <div className="px-8 py-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-slate-900 dark:text-white font-black">ISS Live Tracking</h2>
                <p className="text-slate-500 dark:text-slate-400 font-bold text-xs">Real-time orbital tracking telemetry</p>
              </div>
              <span className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-slate-100 dark:border-slate-700 shadow-inner">
                Auto-Refresh: ON
              </span>
            </div>
            <div className="flex-grow relative h-[350px]">
              <ISSMap />
            </div>
          </div>

          {/* Section 2: Breaking News Intelligence */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl text-slate-900 dark:text-white font-black">Breaking News</h2>
              <p className="text-slate-500 dark:text-slate-400 font-bold text-xs">Latest updates from orbit and beyond</p>
            </div>
            <NewsGrid />
          </div>
        </div>

        {/* RIGHT COLUMN - Metrics Sidebar */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Live Telemetry Stats Card - THEME FIXED */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2.5rem] shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Live Telemetry</h3>
            <ISSStats />
          </div>

          {/* Chart 1: Speed Trend - SMALLER */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 border-b border-slate-50 dark:border-slate-800 pb-4">ISS Velocity Trend</h3>
            <div className="h-[250px]">
              <SpeedChart />
            </div>
          </div>

          {/* Chart 2: News Distribution - SMALLER */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 border-b border-slate-50 dark:border-slate-800 pb-4">Topic Distribution</h3>
            <div className="h-[220px]">
              <CategoryChart />
            </div>
          </div>

          {/* Crew Information */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8 border-b border-slate-50 dark:border-slate-800 pb-4">Active Orbital Crew</h3>
            <AstronautsList />
          </div>

        </div>
      </div>

      {/* Floating Chat Assistant */}
      <Chatbot />
    </div>
  );
}
