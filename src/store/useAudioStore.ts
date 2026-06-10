import { create } from 'zustand'

interface BandAmplitudes {
  bass: number
  mid: number
  treble: number
}

interface AudioState {
  isPlaying: boolean
  isMicActive: boolean
  volume: number
  currentTime: number
  duration: number
  fileName: string
  averageAmplitude: number
  bandAmplitudes: BandAmplitudes
  frequencyData: Uint8Array
  timeDomainData: Uint8Array
  bloomEnabled: boolean
  particlesEnabled: boolean
  autoRotate: boolean
  waveRingEnabled: boolean
  setIsPlaying: (v: boolean) => void
  setIsMicActive: (v: boolean) => void
  setVolume: (v: number) => void
  setCurrentTime: (v: number) => void
  setDuration: (v: number) => void
  setFileName: (v: string) => void
  setAverageAmplitude: (v: number) => void
  setBandAmplitudes: (v: BandAmplitudes) => void
  setFrequencyData: (v: Uint8Array) => void
  setTimeDomainData: (v: Uint8Array) => void
  setBloomEnabled: (v: boolean) => void
  setParticlesEnabled: (v: boolean) => void
  setAutoRotate: (v: boolean) => void
  setWaveRingEnabled: (v: boolean) => void
}

export const useAudioStore = create<AudioState>((set) => ({
  isPlaying: false,
  isMicActive: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  fileName: '',
  averageAmplitude: 0,
  bandAmplitudes: { bass: 0, mid: 0, treble: 0 },
  frequencyData: new Uint8Array(0),
  timeDomainData: new Uint8Array(0),
  bloomEnabled: true,
  particlesEnabled: true,
  autoRotate: true,
  waveRingEnabled: true,
  setIsPlaying: (v) => set({ isPlaying: v }),
  setIsMicActive: (v) => set({ isMicActive: v }),
  setVolume: (v) => set({ volume: v }),
  setCurrentTime: (v) => set({ currentTime: v }),
  setDuration: (v) => set({ duration: v }),
  setFileName: (v) => set({ fileName: v }),
  setAverageAmplitude: (v) => set({ averageAmplitude: v }),
  setBandAmplitudes: (v) => set({ bandAmplitudes: v }),
  setFrequencyData: (v) => set({ frequencyData: v }),
  setTimeDomainData: (v) => set({ timeDomainData: v }),
  setBloomEnabled: (v) => set({ bloomEnabled: v }),
  setParticlesEnabled: (v) => set({ particlesEnabled: v }),
  setAutoRotate: (v) => set({ autoRotate: v }),
  setWaveRingEnabled: (v) => set({ waveRingEnabled: v }),
}))
