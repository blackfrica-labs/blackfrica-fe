import { create } from 'zustand';

interface AppState {
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toggleSearch: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCollectionCategory: string;
  setActiveCollectionCategory: (category: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  searchOpen: false,
  setSearchOpen: (open) => set({ searchOpen: open }),
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  activeCollectionCategory: 'all',
  setActiveCollectionCategory: (category) => set({ activeCollectionCategory: category }),
}));
