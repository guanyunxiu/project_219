import { useRef, useCallback, useEffect, useState } from 'react'
import { Upload, Mic, MicOff, Play, Pause, Volume2, Sparkles, RotateCcw, CircleDot, Activity, Camera, Zap } from 'lucide-react'
import { useAudioStore, type CameraMode } from '@/store/useAudioStore'
import { useAudioAnalyzer } from '@/hooks/useAudioAnalyzer'

function formatTime(s: number) {
  if (!s || isNaN(s)) return '0:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

const CAMERA_LABELS: Record<CameraMode, string> = {
  orbit: 'Orbit',
  front: 'Front',
  topdown: 'Top',
  tracking: 'Track',
}

const CAMERA_MODES: CameraMode[] = ['orbit', 'front', 'topdown', 'tracking']

export default function ControlPanel() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const { loadFile, togglePlay, seek, setVolume, toggleMic } = useAudioAnalyzer()

  const isPlaying = useAudioStore((s) => s.isPlaying)
  const isMicActive = useAudioStore((s) => s.isMicActive)
  const volume = useAudioStore((s) => s.volume)
  const currentTime = useAudioStore((s) => s.currentTime)
  const duration = useAudioStore((s) => s.duration)
  const fileName = useAudioStore((s) => s.fileName)
  const averageAmplitude = useAudioStore((s) => s.averageAmplitude)
  const bandAmplitudes = useAudioStore((s) => s.bandAmplitudes)
  const bloomEnabled = useAudioStore((s) => s.bloomEnabled)
  const particlesEnabled = useAudioStore((s) => s.particlesEnabled)
  const autoRotate = useAudioStore((s) => s.autoRotate)
  const waveRingEnabled = useAudioStore((s) => s.waveRingEnabled)
  const cameraMode = useAudioStore((s) => s.cameraMode)
  const beat = useAudioStore((s) => s.beat)

  const setBloomEnabled = useAudioStore((s) => s.setBloomEnabled)
  const setParticlesEnabled = useAudioStore((s) => s.setParticlesEnabled)
  const setAutoRotate = useAudioStore((s) => s.setAutoRotate)
  const setWaveRingEnabled = useAudioStore((s) => s.setWaveRingEnabled)
  const setCameraMode = useAudioStore((s) => s.setCameraMode)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      loadFile(file)
    }
    if (e.target) e.target.value = ''
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0
  const isActive = isPlaying || isMicActive

  const getSeekTime = useCallback((clientX: number) => {
    const bar = progressRef.current
    if (!bar || duration <= 0) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    seek(ratio * duration)
  }, [duration, seek])

  useEffect(() => {
    if (!isDragging) return

    const handleMove = (e: MouseEvent) => {
      e.preventDefault()
      getSeekTime(e.clientX)
    }

    const handleUp = () => {
      setIsDragging(false)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseup', handleUp)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseup', handleUp)
    }
  }, [isDragging, getSeekTime])

  const cycleCamera = () => {
    const idx = CAMERA_MODES.indexOf(cameraMode)
    setCameraMode(CAMERA_MODES[(idx + 1) % CAMERA_MODES.length])
  }

  return (
    <div className="pointer-events-auto absolute bottom-0 left-0 right-0 z-20">
      <div className="mx-auto max-w-4xl px-4 pb-5">
        <div
          className="rounded-2xl border px-5 py-4 backdrop-blur-2xl"
          style={{
            background: 'rgba(8, 8, 28, 0.88)',
            borderColor: isActive ? 'rgba(68, 0, 255, 0.2)' : 'rgba(255, 255, 255, 0.06)',
            boxShadow: isActive
              ? '0 -4px 40px rgba(68, 0, 255, 0.12), inset 0 1px 0 rgba(255,255,255,0.04)'
              : 'inset 0 1px 0 rgba(255,255,255,0.03)',
            transition: 'border-color 0.5s, box-shadow 0.5s',
          }}
        >
          {fileName && (
            <div className="mb-3 flex items-center gap-3">
              <div
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: isActive ? '#00ff88' : '#444',
                  boxShadow: isActive ? '0 0 8px #00ff88, 0 0 20px rgba(0,255,136,0.3)' : 'none',
                  transition: 'all 0.3s',
                }}
              />
              <span className="text-[11px] text-white/50 truncate max-w-[220px] font-light tracking-wide">{fileName}</span>
              {averageAmplitude > 0 && (
                <div className="ml-auto flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="h-3 w-1 rounded-full bg-red-500/80" style={{ height: `${4 + bandAmplitudes.bass * 12}px`, transition: 'height 0.05s' }} />
                    <div className="h-3 w-1 rounded-full bg-green-500/80" style={{ height: `${4 + bandAmplitudes.mid * 12}px`, transition: 'height 0.05s' }} />
                    <div className="h-3 w-1 rounded-full bg-blue-500/80" style={{ height: `${4 + bandAmplitudes.treble * 12}px`, transition: 'height 0.05s' }} />
                  </div>
                  <span className="text-[10px] text-white/25 font-mono">
                    {(averageAmplitude * 100).toFixed(0)}%
                  </span>
                  {beat && (
                    <Zap size={10} className="text-yellow-400/80" style={{ filter: 'drop-shadow(0 0 4px rgba(255,200,0,0.6))' }} />
                  )}
                </div>
              )}
            </div>
          )}

          {!isMicActive && (
            <div className="mb-3 flex items-center gap-3 group">
              <span className="text-[10px] text-white/30 w-8 text-right font-mono tabular-nums">{formatTime(currentTime)}</span>
              <div
                ref={progressRef}
                className="relative h-2 flex-1 cursor-pointer rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
                onClick={(e) => getSeekTime(e.clientX)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  setIsDragging(true)
                  getSeekTime(e.clientX)
                }}
              >
                <div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #4400ff, #00ccff, #00ffaa)',
                  }}
                />
                <div
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-white/30 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    left: `calc(${progress}% - 7px)`,
                    background: '#4400ff',
                    boxShadow: '0 0 8px rgba(68,0,255,0.5)',
                  }}
                />
              </div>
              <span className="text-[10px] text-white/30 w-8 font-mono tabular-nums">{formatTime(duration)}</span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.wav,audio/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-white/50 transition-all duration-200 hover:border-[#4400ff]/40 hover:text-white hover:bg-[#4400ff]/10 hover:shadow-[0_0_12px_rgba(68,0,255,0.15)]"
              title="Upload audio file"
            >
              <Upload size={15} />
            </button>

            <button
              onClick={toggleMic}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 ${
                isMicActive
                  ? 'border-red-500/40 bg-red-500/10 text-red-400 shadow-[0_0_12px_rgba(255,0,0,0.15)]'
                  : 'border-white/8 bg-white/[0.03] text-white/50 hover:border-[#00ccff]/40 hover:text-white hover:bg-[#00ccff]/10 hover:shadow-[0_0_12px_rgba(0,204,255,0.15)]'
              }`}
              title="Toggle microphone"
            >
              {isMicActive ? <MicOff size={15} /> : <Mic size={15} />}
            </button>

            {!isMicActive && (
              <button
                onClick={togglePlay}
                disabled={!fileName}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 ${
                  fileName
                    ? 'border-[#4400ff]/30 bg-[#4400ff]/10 text-white hover:bg-[#4400ff]/20 hover:shadow-[0_0_16px_rgba(68,0,255,0.25)]'
                    : 'border-white/5 bg-white/[0.02] text-white/15 cursor-not-allowed'
                }`}
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
            )}

            <div className="flex items-center gap-2 ml-1 px-2">
              <Volume2 size={13} className="text-white/30" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="volume-slider h-1 w-20 cursor-pointer appearance-none rounded-full"
              />
            </div>

            <div className="ml-auto flex items-center gap-1">
              <button
                onClick={cycleCamera}
                className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[10px] transition-all duration-200 ${
                  cameraMode !== 'orbit'
                    ? 'border-[#ff8800]/25 bg-[#ff8800]/8 text-[#ff8800]'
                    : 'border-white/5 bg-white/[0.02] text-white/20'
                }`}
                title={`Camera: ${CAMERA_LABELS[cameraMode]}`}
              >
                <Camera size={9} />
                {CAMERA_LABELS[cameraMode]}
              </button>

              <button
                onClick={() => setBloomEnabled(!bloomEnabled)}
                className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[10px] transition-all duration-200 ${
                  bloomEnabled
                    ? 'border-[#4400ff]/25 bg-[#4400ff]/8 text-[#aa88ff]'
                    : 'border-white/5 bg-white/[0.02] text-white/20'
                }`}
                title="Bloom effect"
              >
                <Sparkles size={9} />
                Bloom
              </button>

              <button
                onClick={() => setParticlesEnabled(!particlesEnabled)}
                className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[10px] transition-all duration-200 ${
                  particlesEnabled
                    ? 'border-[#00ffaa]/25 bg-[#00ffaa]/8 text-[#00ffaa]'
                    : 'border-white/5 bg-white/[0.02] text-white/20'
                }`}
                title="Particles"
              >
                <CircleDot size={9} />
                Particles
              </button>

              <button
                onClick={() => setWaveRingEnabled(!waveRingEnabled)}
                className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[10px] transition-all duration-200 ${
                  waveRingEnabled
                    ? 'border-[#00ccff]/25 bg-[#00ccff]/8 text-[#00ccff]'
                    : 'border-white/5 bg-white/[0.02] text-white/20'
                }`}
                title="Wave ring"
              >
                <Activity size={9} />
                Wave
              </button>

              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[10px] transition-all duration-200 ${
                  autoRotate
                    ? 'border-[#ffaa00]/25 bg-[#ffaa00]/8 text-[#ffaa00]'
                    : 'border-white/5 bg-white/[0.02] text-white/20'
                }`}
                title="Auto rotate"
              >
                <RotateCcw size={9} />
                Rotate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
