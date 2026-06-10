import MusicScene from '@/components/MusicScene'
import ControlPanel from '@/components/ControlPanel'

export default function Home() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#030308]">
      <MusicScene />
      <ControlPanel />

      <div className="pointer-events-none fixed top-0 left-0 z-30 w-full">
        <div className="flex items-center justify-center py-6">
          <div className="flex items-center gap-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-500/30" />
            <h1
              className="text-lg font-light tracking-[0.5em] text-white/40 uppercase"
              style={{
                fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
                textShadow: '0 0 60px rgba(68,0,255,0.1)',
                letterSpacing: '0.5em',
              }}
            >
              Sound Stage
            </h1>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-500/30" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed top-1/2 left-6 z-30 -translate-y-1/2">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />
          <span className="text-[8px] text-white/15 tracking-[0.3em] uppercase" style={{ writingMode: 'vertical-rl' }}>3D Visualizer</span>
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />
        </div>
      </div>

      <div className="pointer-events-none fixed bottom-5 right-6 z-30">
        <span className="text-[9px] text-white/10 tracking-widest font-mono">v2.0</span>
      </div>
    </div>
  )
}
