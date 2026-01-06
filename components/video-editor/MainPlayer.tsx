"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useVideoEditorStore } from "@/store/useVideoEditorStore"
import { Play, Pause, SkipBack, SkipForward, Maximize2 } from "lucide-react"

export function MainPlayer() {
    const { shots, currentShotIndex, isPlaying, setPlaying, setCurrentShotIndex } = useVideoEditorStore()
    const currentShot = shots[currentShotIndex]

    // 自动播放逻辑
    React.useEffect(() => {
        let timer: NodeJS.Timeout
        if (isPlaying && currentShot) {
            timer = setTimeout(() => {
                if (currentShotIndex < shots.length - 1) {
                    setCurrentShotIndex(currentShotIndex + 1)
                } else {
                    setPlaying(false) // 播放结束
                    setCurrentShotIndex(0) // 循环? 或者停在最后
                }
            }, currentShot.duration * 1000)
        }
        return () => clearTimeout(timer)
    }, [isPlaying, currentShotIndex, shots, setCurrentShotIndex, setPlaying, currentShot])

    if (!currentShot) return <div className="flex-1 bg-black" />

    return (
        <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black group">
            {/* 模糊背景 - 营造沉浸感 */}
            <div
                className="absolute inset-0 opacity-20 blur-[100px] scale-150 transition-colors duration-1000"
                style={{
                    backgroundImage: currentShot.imageUrl ? `url(${currentShot.imageUrl})` : 'none',
                    backgroundPosition: 'center',
                    backgroundSize: 'cover'
                }}
            />

            {/* 网格纹理叠加 */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_2px,transparent_2px),linear-gradient(90deg,rgba(18,18,18,0)_2px,transparent_2px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />

            {/* 核心播放内容 */}
            <div className="relative z-10 w-full max-w-4xl aspect-video bg-black rounded shadow-2xl overflow-hidden ring-1 ring-white/10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentShot.id}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                        transition={{ duration: 0.5 }}
                    >
                        {currentShot.videoUrl ? (
                            <video
                                src={currentShot.videoUrl}
                                className="w-full h-full object-contain bg-zinc-900"
                                autoPlay={isPlaying}
                                loop
                                muted
                                playsInline
                            />
                        ) : currentShot.imageUrl ? (
                            <img
                                src={currentShot.imageUrl}
                                className="w-full h-full object-contain bg-zinc-900"
                                alt={`Shot ${currentShot.sequence}`}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-700">
                                <span className="text-sm">等待生成画面...</span>
                            </div>
                        )}

                        {/* 模拟的"播放中"进度条 (如果正在播放) */}
                        {isPlaying && (
                            <motion.div
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: currentShot.duration, ease: "linear" }}
                                className="absolute bottom-0 left-0 h-1 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* 悬浮字幕预览 */}
                {currentShot.dialogue && (
                    <div className="absolute bottom-8 left-0 right-0 text-center px-10 pointer-events-none">
                        <span className="inline-block px-4 py-1 bg-black/60 backdrop-blur-md rounded text-white text-lg font-medium shadow-lg border border-white/5">
                            {currentShot.dialogue}
                        </span>
                    </div>
                )}
            </div>

            {/* 极简悬浮控制条 - 鼠标hover或暂停时显示 */}
            <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 px-6 py-3 bg-black/60 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl transition-all duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0' : 'opacity-100 translate-y-0'}`}>
                <button
                    onClick={() => setCurrentShotIndex(Math.max(0, currentShotIndex - 1))}
                    className="text-zinc-400 hover:text-white transition-colors"
                >
                    <SkipBack className="size-5" />
                </button>

                <button
                    onClick={() => setPlaying(!isPlaying)}
                    className="size-12 flex items-center justify-center bg-white rounded-full text-black hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                    {isPlaying ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current ml-1" />}
                </button>

                <button
                    onClick={() => setCurrentShotIndex(Math.min(shots.length - 1, currentShotIndex + 1))}
                    className="text-zinc-400 hover:text-white transition-colors"
                >
                    <SkipForward className="size-5" />
                </button>

                <div className="w-px h-4 bg-white/20 mx-2" />

                <div className="text-xs font-mono text-zinc-400">
                    <span className="text-white">{String(currentShotIndex + 1).padStart(2, '0')}</span>
                    <span className="mx-1 opacity-50">/</span>
                    <span>{String(shots.length).padStart(2, '0')}</span>
                </div>
            </div>
        </div>
    )
}
