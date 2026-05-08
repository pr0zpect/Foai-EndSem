import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // ISS State
      currentISSPosition: null,
      previousPositions: [],
      speedHistory: [],
      astronauts: [],
      nearestPlace: 'Detecting...',
      
      setISSPosition: (pos) => {
        const prevPositions = get().previousPositions;
        const newPositions = [...prevPositions, pos].slice(-15);
        set({ 
          currentISSPosition: pos,
          previousPositions: newPositions
        });
      },
      
      setSpeedHistory: (speedData) => {
        const currentHistory = get().speedHistory;
        const newHistory = [...currentHistory, speedData].slice(-30);
        set({ speedHistory: newHistory });
      },
      
      setAstronauts: (astronauts) => set({ astronauts }),
      setNearestPlace: (place) => set({ nearestPlace: place }),

      // News State
      news: [],
      newsCategories: ['Technology', 'Space', 'AI', 'Science'],
      selectedCategory: 'Technology',
      lastNewsFetch: null,
      
      setNews: (news) => set({ news, lastNewsFetch: Date.now() }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),

      // Chat State
      messages: [
        { id: 1, role: 'assistant', content: 'Hello! I am your SpacePulse AI assistant. I can help you with ISS tracking and news updates. How can I assist you today?' }
      ],
      addMessage: (message) => {
        const currentMessages = get().messages;
        set({ messages: [...currentMessages, message].slice(-30) });
      },
      clearChat: () => set({ messages: [] }),

      // UI State
      darkMode: true,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'spacepulse-storage',
      partialize: (state) => ({ 
        previousPositions: state.previousPositions,
        speedHistory: state.speedHistory,
        messages: state.messages,
        darkMode: state.darkMode,
        news: state.news,
        lastNewsFetch: state.lastNewsFetch,
        selectedCategory: state.selectedCategory
      }),
    }
  )
);

export default useStore;
