import { useMuseumStore } from '@/store/useMuseumStore'
import { eraZones } from '@/data/exhibits'
import { X, Clock, Sparkles } from 'lucide-react'

const eraIcons: Record<string, string> = {
  ancient: '🪨',
  classical: '🏛️',
  industrial: '⚙️',
  future: '🔮',
}

const eraSubtitles: Record<string, string> = {
  ancient: '约250万年前 — 约4000年前',
  classical: '约公元前3000年 — 公元5世纪',
  industrial: '18世纪 — 20世纪初',
  future: '21世纪及以后',
}

export default function TimeCardOverlay() {
  const { selectedExhibit, setSelectedExhibit } = useMuseumStore()

  if (!selectedExhibit) return null

  const zone = eraZones.find((z) => z.id === selectedExhibit.era)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={() => setSelectedExhibit(null)}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative z-10 w-[460px] max-w-[90vw] animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl"
          style={{
            background: `linear-gradient(135deg, rgba(15,15,20,0.95) 0%, rgba(25,25,35,0.95) 50%, rgba(15,15,20,0.95) 100%)`,
          }}
        >
          <div
            className="absolute top-0 left-0 h-[3px] w-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${zone?.spotColor || '#FFD700'}, transparent)`,
            }}
          />

          <div
            className="absolute top-0 left-0 h-full w-full opacity-[0.03]"
            style={{
              backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px)`,
            }}
          />

          <div className="relative p-8">
            <button
              onClick={() => setSelectedExhibit(null)}
              className="absolute top-4 right-4 text-white/30 transition-all hover:text-white/70 hover:rotate-90 duration-300"
            >
              <X size={20} />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg text-lg"
                style={{
                  backgroundColor: `${zone?.spotColor || '#FFD700'}15`,
                  boxShadow: `0 0 15px ${zone?.spotColor || '#FFD700'}20`,
                }}
              >
                {eraIcons[selectedExhibit.era] || '✨'}
              </div>
              <div>
                <span
                  className="text-xs font-bold tracking-[0.2em] uppercase"
                  style={{ color: zone?.spotColor || '#FFD700' }}
                >
                  {zone?.label || ''}
                </span>
                <div className="flex items-center gap-1 mt-0.5">
                  <Clock size={10} className="text-gray-600" />
                  <span className="text-[10px] text-gray-600">
                    {eraSubtitles[selectedExhibit.era] || ''}
                  </span>
                </div>
              </div>
            </div>

            <h2
              className="mb-2 text-3xl font-bold text-white"
              style={{ fontFamily: "'Noto Serif SC', 'SimSun', serif" }}
            >
              {selectedExhibit.name}
            </h2>

            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={12} style={{ color: zone?.spotColor || '#FFD700' }} />
              <span className="text-xs text-gray-500">时光遗物</span>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-700/50 to-transparent" />
            </div>

            <div className="relative mb-6 pl-5">
              <div
                className="absolute top-0 left-0 h-full w-[2px] rounded-full"
                style={{
                  backgroundColor: zone?.spotColor || '#FFD700',
                  opacity: 0.5,
                  boxShadow: `0 0 8px ${zone?.spotColor || '#FFD700'}40`,
                }}
              />
              <p
                className="text-[15px] leading-[1.8] text-gray-300"
                style={{ fontFamily: "'Noto Serif SC', 'SimSun', serif" }}
              >
                {selectedExhibit.description}
              </p>
            </div>

            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor: `${zone?.spotColor || '#FFD700'}08`,
                border: `1px solid ${zone?.spotColor || '#FFD700'}15`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: zone?.spotColor || '#FFD700',
                      boxShadow: `0 0 6px ${zone?.spotColor || '#FFD700'}`,
                    }}
                  />
                  <span className="text-xs text-gray-500">展品状态：时空稳定</span>
                </div>
                <span className="text-[10px] text-gray-600">ID: {selectedExhibit.id.toUpperCase()}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-gray-600">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-700/50" />
              <span>点击外部或 ✕ 关闭</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gray-700/50" />
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 h-[3px] w-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${zone?.spotColor || '#FFD700'}40, transparent)`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
