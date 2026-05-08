import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, RefreshCw, AlertCircle } from 'lucide-react';
import useStore from '../../context/useStore';
import { fetchNewsByCategory } from '../../services/newsService';
import NewsCard from './NewsCard';
import toast from 'react-hot-toast';

export default function NewsGrid() {
  const { news, setNews, selectedCategory, lastNewsFetch } = useStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const CACHE_TIME = 15 * 60 * 1000; // 15 minutes

  const loadNews = async (force = false) => {
    // Check cache
    const now = Date.now();
    if (!force && news.length > 0 && lastNewsFetch && (now - lastNewsFetch < CACHE_TIME)) {
      console.log('Using cached news data');
      return;
    }

    setLoading(true);
    setError(false);
    try {
      const articles = await fetchNewsByCategory(selectedCategory);
      setNews(articles.slice(0, 10)); // Total 10 articles as per PRD
      toast.success(`Updated ${selectedCategory} intelligence`);
    } catch (err) {
      setError(true);
      toast.error('Failed to update news');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, [selectedCategory]);

  const sortedNews = [...news].sort((a, b) => {
    if (sortBy === 'date') return new Date(b.publishedAt) - new Date(a.publishedAt);
    if (sortBy === 'source') return a.source.name.localeCompare(b.source.name);
    return 0;
  });

  const filteredNews = sortedNews.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.source.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative flex-grow group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-mission-red transition-colors" />
          <input 
            type="text" 
            placeholder="Search mission intelligence..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl pl-14 pr-6 py-5 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-mission-red/5 focus:border-mission-red transition-all shadow-sm"
          />
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="flex-grow md:flex-none bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-4 focus:ring-mission-red/5 focus:border-mission-red transition-all shadow-sm appearance-none cursor-pointer"
          >
            <option value="date" className="bg-white dark:bg-slate-900">Latest First</option>
            <option value="source" className="bg-white dark:bg-slate-900">By Source</option>
          </select>
          
          <button 
            onClick={() => loadNews(true)}
            disabled={loading}
            className="p-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-3xl hover:bg-mission-red dark:hover:bg-mission-red hover:text-white transition-all shadow-md disabled:opacity-50"
            title="Manual Refresh"
          >
            <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* News List */}
      <div className="grid grid-cols-1 gap-6 min-h-[600px]">
        <AnimatePresence mode="popLayout">
          {loading ? (
            [...Array(5)].map((_, i) => (
              <div key={i} className="h-64 bg-slate-50 dark:bg-slate-800/50 animate-pulse rounded-[2.5rem] border border-slate-100 dark:border-slate-800"></div>
            ))
          ) : error ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 bg-red-50/50 dark:bg-red-950/10 rounded-[3rem] border-2 border-dashed border-red-100 dark:border-red-900/30"
            >
              <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
              <p className="text-red-900 dark:text-red-400 font-black uppercase tracking-widest mb-6">Intelligence Link Failed</p>
              <button 
                onClick={() => loadNews(true)}
                className="px-10 py-4 bg-red-500 text-white rounded-full font-black uppercase tracking-widest text-xs hover:bg-red-600 transition-all shadow-xl shadow-red-500/20"
              >
                Reconnect Signal
              </button>
            </motion.div>
          ) : filteredNews.length > 0 ? (
            filteredNews.map((article, idx) => (
              <NewsCard key={article.title + idx} article={article} index={idx} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-slate-400">
               <p className="font-black uppercase tracking-[0.2em] text-xs">No Signal Detected</p>
               <p className="font-bold text-sm mt-2">Adjust your search parameters</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
