import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  priorityFilter: 'All' | 'Low' | 'Medium' | 'High';
  setPriorityFilter: (filter: 'All' | 'Low' | 'Medium' | 'High') => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'dark',
      toggleTheme: () => 
        set((state) => ({ 
          theme: state.theme === 'light' ? 'dark' : 'light' 
        })),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      priorityFilter: 'All',
      setPriorityFilter: (filter) => set({ priorityFilter: filter, currentPage: 1 }),
      currentPage: 1,
      setCurrentPage: (page) => set({ currentPage: page }),
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
