import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar, User } from 'lucide-react';

const NewsCard = forwardRef(({ article, index }, ref) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden hover:border-mission-red dark:hover:border-mission-red transition-all shadow-sm flex flex-col md:flex-row"
    >
      {/* Image Section */}
      <div className="relative md:w-1/3 h-48 md:h-auto overflow-hidden">
        <img 
          src={article.urlToImage || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400'} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 w-8 h-8 bg-mission-red text-white text-xs font-black rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-lg">
          {index + 1}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-grow p-6 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 rounded-full">
              {article.source.name}
            </span>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase">
              <Calendar className="w-3 h-3" />
              {formattedDate}
            </div>
          </div>
          
          <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-mission-red transition-colors">
            {article.title}
          </h3>
          
          <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {article.description || "No further details available for this orbital intelligence report."}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
            <User className="w-3 h-3 text-mission-red" />
            <span className="truncate max-w-[100px]">{article.author || 'Mission Staff'}</span>
          </div>
          
          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-mission-red dark:hover:bg-mission-red hover:text-white transition-all shadow-md group/btn"
          >
            Read More
            <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
});

export default NewsCard;
