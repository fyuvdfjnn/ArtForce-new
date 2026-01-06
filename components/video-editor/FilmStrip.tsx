"use client"

import * as React from "react"
import { Reorder, useDragControls, motion } from "framer-motion"
import { useVideoEditorStore, Shot } from "@/store/useVideoEditorStore"
import { Image as ImageIcon, Trash2, Copy } from "lucide-react"

export function FilmStrip() {
    const { shots, currentShotIndex, setCurrentShotIndex, setShots, updateShot } = useVideoEditorStore()
    const stripRef = React.useRef<HTMLDivElement>(null)

    // 自动滚动到当前分镜
    React.useEffect(() => {
        if (stripRef.current && shots.length > 0) {
            const container = stripRef.current
            const activeEl = container.querySelector(`[data-index="${currentShotIndex}"]`) as HTMLElement
            if (activeEl) {
                activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
            }
        }
    }, [currentShotIndex, shots.length])

    const handleReorder = (newOrder: Shot[]) => {
        setShots(newOrder)
        // 更新当前选中的索引以跟随拖拽
        const currentShot = shots[currentShotIndex]
        if (currentShot) {
            const newIndex = newOrder.findIndex(s => s.id === currentShot.id)
            if (newIndex !== -1) {
                setCurrentShotIndex(newIndex)
            }
        }
    }

    const handleDelete = (e: React.MouseEvent, shotId: string) => {
        e.stopPropagation() // 防止触发选中
        const newShots = shots.filter(s => s.id !== shotId)
        setShots(newShots)
        // 调整当前索引
        if (currentShotIndex >= newShots.length) {
            setCurrentShotIndex(Math.max(0, newShots.length - 1))
        }
    }

    const handleDuplicate = (e: React.MouseEvent, shot: Shot) => {
        e.stopPropagation()
        const newShot: Shot = {
            ...shot,
            id: `${shot.id}-copy-${Date.now()}`,
            sequence: `${shot.sequence}-副本`
        }
        const insertIndex = shots.findIndex(s => s.id === shot.id) + 1
        const newShots = [...shots]
        newShots.splice(insertIndex, 0, newShot)
        setShots(newShots)
    }

    return (
        <div className="h-[200px] bg-zinc-950 border-t border-zinc-800 flex flex-col shrink-0 z-20">
            {/* 工具栏 */}
            <div className="flex items-center justify-between px-6 py-2 border-b border-zinc-800/50">
                <div className="flex items-center gap-4">
                    <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Story Board</span>

                </div>

                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-600">按住拖拽排序</span>
                </div>
            </div>

            {/* 胶片滚动区 - 使用 Reorder 实现拖拽 */}
            <div ref={stripRef} className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar px-6 py-4">
                <Reorder.Group
                    axis="x"
                    values={shots}
                    onReorder={handleReorder}
                    className="flex gap-3 h-full items-center"
                >
                    {shots.map((shot, index) => (
                        <ShotCard
                            key={shot.id}
                            shot={shot}
                            index={index}
                            isActive={index === currentShotIndex}
                            onSelect={() => setCurrentShotIndex(index)}
                            onDelete={(e) => handleDelete(e, shot.id)}
                            onDuplicate={(e) => handleDuplicate(e, shot)}
                        />
                    ))}

                    {/* 添加按钮 */}
                    <button className="flex-shrink-0 w-[60px] h-full rounded-lg border border-dashed border-zinc-800 flex items-center justify-center text-zinc-700 hover:text-zinc-400 hover:border-zinc-600 transition-colors">
                        <span className="text-2xl font-light">+</span>
                    </button>

                    {/* 右侧占位 */}
                    <div className="w-10 flex-shrink-0" />
                </Reorder.Group>
            </div>
        </div>
    )
}

interface ShotCardProps {
    shot: Shot
    index: number
    isActive: boolean
    onSelect: () => void
    onDelete: (e: React.MouseEvent) => void
    onDuplicate: (e: React.MouseEvent) => void
}

function ShotCard({ shot, index, isActive, onSelect, onDelete, onDuplicate }: ShotCardProps) {
    const dragControls = useDragControls()

    return (
        <Reorder.Item
            value={shot}
            dragListener={true}
            dragControls={dragControls}
            data-index={index}
            onClick={onSelect}
            className={`group relative flex-shrink-0 w-[140px] h-full rounded-lg overflow-hidden cursor-grab active:cursor-grabbing transition-all duration-300 border ${isActive
                ? 'border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-105 z-10'
                : 'border-zinc-800 hover:border-zinc-600 hover:scale-[1.02]'
                }`}
            whileDrag={{
                scale: 1.08,
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                zIndex: 50
            }}
            layout
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            {/* 缩略图 */}
            {shot.imageUrl ? (
                <img
                    src={shot.imageUrl}
                    className="w-full h-full object-cover pointer-events-none"
                    alt={`Shot ${shot.sequence}`}
                    draggable={false}
                />
            ) : (
                <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                    <ImageIcon className="size-8 text-zinc-700" />
                </div>
            )}

            {/* 底部信息栏 - 参考截图设计 */}
            <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/95 via-black/80 to-transparent">
                <div className="flex items-center justify-between">
                    {/* 左侧：序号和时长 */}
                    <div className="flex items-center gap-1.5">
                        <span className={`text-xs font-bold font-mono ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`}>
                            {shot.sequence}
                        </span>
                    </div>

                    {/* 右侧：操作按钮 (hover时显示) */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={onDuplicate}
                            className="p-1 rounded hover:bg-white/10 text-zinc-500 hover:text-white transition-colors"
                            title="复制"
                        >
                            <Copy className="size-3.5" />
                        </button>
                        <button
                            onClick={onDelete}
                            className="p-1 rounded hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition-colors"
                            title="删除"
                        >
                            <Trash2 className="size-3.5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* 激活态光效 */}
            {isActive && (
                <div className="absolute inset-0 bg-cyan-500/10 pointer-events-none" />
            )}
        </Reorder.Item>
    )
}
