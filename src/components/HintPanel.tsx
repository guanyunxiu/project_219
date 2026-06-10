import { Mouse, Move, ZoomIn, Hand } from 'lucide-react'

export default function HintPanel() {
  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-2 rounded-xl border border-white/5 bg-black/50 px-4 py-3 backdrop-blur-md">
      <span className="mb-1 text-[10px] font-medium tracking-[0.2em] text-gray-500 uppercase">操作指引</span>
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Mouse size={13} className="text-gray-500" />
        <span>左键拖拽旋转</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <ZoomIn size={13} className="text-gray-500" />
        <span>滚轮缩放</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Move size={13} className="text-gray-500" />
        <span>右键平移</span>
      </div>
      <div className="h-px bg-white/5 my-1" />
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Hand size={13} className="text-amber-500/60" />
        <span>点击展品查看详情</span>
      </div>
    </div>
  )
}
