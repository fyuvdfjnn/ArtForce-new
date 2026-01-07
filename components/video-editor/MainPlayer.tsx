"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useVideoEditorStore } from "@/store/useVideoEditorStore"
import { Play, Pause, SkipBack, SkipForward } from "lucide-react"

export function MainPlayer() {
    const { shots, currentShotIndex, isPlaying, setPlaying, setCurrentShotIndex, isPresentationMode } = useVideoEditorStore()
    const currentShot = shots[currentShotIndex]
    const prevShotRef = React.useRef(currentShot)

    // 预加载所有图片到浏览器缓存
    React.useEffect(() => {
        shots.forEach((shot) => {
            if (shot.imageUrl) {
                const img = new Image()
                img.src = shot.imageUrl
            }
        })
    }, [shots])

    // 跟踪上一个 shot 用于背景层
    React.useEffect(() => {
        // 延迟更新，确保新帧完全淡入后才更新背景
        const timer = setTimeout(() => {
            prevShotRef.current = currentShot
        }, 600)
        return () => clearTimeout(timer)
    }, [currentShot])

    // 自动播放逻辑 - 仅用于图片帧
    React.useEffect(() => {
        let timer: NodeJS.Timeout
        if (isPlaying && currentShot && !currentShot.videoUrl) {
            timer = setTimeout(() => {
                if (currentShotIndex < shots.length - 1) {
                    setCurrentShotIndex(currentShotIndex + 1)
                } else {
                    setPlaying(false)
                    setCurrentShotIndex(0)
                }
            }, currentShot.duration * 1000)
        }
        return () => clearTimeout(timer)
    }, [isPlaying, currentShotIndex, shots, setCurrentShotIndex, setPlaying, currentShot])

    if (!currentShot) return <div className="flex-1 bg-black" />

    const prevShot = prevShotRef.current

    return (
        <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black group">
            {/* 模糊背景 */}
            <div
                className="absolute inset-0 opacity-30 blur-[120px] scale-150 transition-all duration-1000"
                style={{
                    backgroundImage: currentShot.imageUrl ? `url(${currentShot.imageUrl})` : 'none',
                    backgroundPosition: 'center',
                    backgroundSize: 'cover'
                }}
            />

            {/* 网格纹理叠加 - 演示模式下隐藏 */}
            {!isPresentationMode && (
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_2px,transparent_2px),linear-gradient(90deg,rgba(18,18,18,0)_2px,transparent_2px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />
            )}

            {/* 核心播放内容 */}
            <div className={`relative z-10 overflow-hidden ring-1 ring-white/10 transition-all duration-500 ${isPresentationMode
                ? 'w-full h-full rounded-none shadow-none'
                : 'w-full max-w-4xl aspect-video rounded shadow-2xl'
                }`}>

                {/* 底层：上一帧（防止黑屏闪烁） */}
                {prevShot && prevShot.id !== currentShot.id && (
                    <div className="absolute inset-0 z-0">
                        {prevShot.videoUrl ? (
                            <video
                                src={prevShot.videoUrl}
                                className="w-full h-full object-contain"
                                muted
                                playsInline
                            />
                        ) : prevShot.imageUrl ? (
                            <img
                                src={prevShot.imageUrl}
                                className={`w-full h-full ${isPresentationMode ? 'object-cover' : 'object-contain'}`}
                                alt="Previous shot"
                            />
                        ) : null}
                    </div>
                )}

                {/* 顶层：当前帧（带动画） */}
                <AnimatePresence mode="sync">
                    <motion.div
                        key={currentShot.id}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: 1,
                            scale: !currentShot.videoUrl ? [1.0, 1.05] : 1,
                            x: !currentShot.videoUrl ? [0, 10] : 0,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            opacity: { duration: 0.5, ease: "easeInOut" },
                            scale: { duration: currentShot.duration, ease: "linear" },
                            x: { duration: currentShot.duration, ease: "linear" }
                        }}
                        className="absolute inset-0 z-10"
                    >
                        {currentShot.videoUrl ? (
                            <video
                                src={currentShot.videoUrl}
                                className="w-full h-full object-contain"
                                autoPlay
                                loop={false}
                                muted
                                playsInline
                                onEnded={() => {
                                    if (isPlaying && currentShotIndex < shots.length - 1) {
                                        setCurrentShotIndex(currentShotIndex + 1)
                                    }
                                }}
                            />
                        ) : currentShot.imageUrl ? (
                            <img
                                src={currentShot.imageUrl}
                                className={`w-full h-full ${isPresentationMode ? 'object-cover' : 'object-contain'}`}
                                alt={`Shot ${currentShot.sequence}`}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-700">
                                <span className="text-sm">等待生成画面...</span>
                            </div>
                        )}

                        {/* 进度条（仅图片帧） */}
                        {isPlaying && !currentShot.videoUrl && (
                            <motion.div
                                key={`progress-${currentShot.id}`}
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: currentShot.duration, ease: "linear" }}
                                className="absolute bottom-0 left-0 h-1 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* 字幕 */}
                {currentShot.dialogue && (
                    <div className={`absolute left-0 right-0 text-center px-10 pointer-events-none z-20 ${isPresentationMode ? 'bottom-20' : 'bottom-8'}`}>
                        <span className={`inline-block px-4 py-2 bg-black/70 backdrop-blur-md rounded-lg text-white font-medium shadow-lg border border-white/5 ${isPresentationMode ? 'text-xl' : 'text-lg'}`}>
                            {currentShot.dialogue}
                        </span>
                    </div>
                )}
            </div>

            {/* 悬浮控制条 */}
            {!isPresentationMode && (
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
            )}
        </div>
    )
}
