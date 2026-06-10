import { create } from 'zustand'
import type { Exhibit } from '@/data/exhibits'

interface MuseumState {
  selectedExhibit: Exhibit | null
  setSelectedExhibit: (exhibit: Exhibit | null) => void
}

export const useMuseumStore = create<MuseumState>((set) => ({
  selectedExhibit: null,
  setSelectedExhibit: (exhibit) => set({ selectedExhibit: exhibit }),
}))
