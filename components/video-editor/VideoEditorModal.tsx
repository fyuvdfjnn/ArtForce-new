"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Download, ChevronLeft, Play, Pause, Maximize2, Minimize2, ChevronRight, Grid } from "lucide-react"
import { useVideoEditorStore } from "@/store/useVideoEditorStore"
import { MainPlayer } from "./MainPlayer"
import { FilmStrip } from "./FilmStrip"
import { ShotSettings } from "./ShotSettings"

export function VideoEditorModal() {
    const { isOpen, closeEditor, isPresentationMode, togglePresentationMode, shots, currentShotIndex, setCurrentShotIndex } = useVideoEditorStore()

    // Keyboard navigation for presentation mode
    React.useEffect(() => {
        if (!isPresentationMode) return

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault()
                setCurrentShotIndex(Math.min(shots.length - 1, currentShotIndex + 1))
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault()
                setCurrentShotIndex(Math.max(0, currentShotIndex - 1))
            } else if (e.key === 'Escape') {
                togglePresentationMode()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isPresentationMode, currentShotIndex, shots.length, setCurrentShotIndex, togglePresentationMode])

    if (!isOpen) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-black flex flex-col overflow-hidden font-sans"
                >
                    {/* 顶部导航栏 - 演示模式下隐藏 */}
                    <AnimatePresence>
                        {!isPresentationMode && (
                            <motion.header
                                initial={{ y: -56, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -56, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="h-14 flex items-center justify-between px-6 z-20 bg-black border-b border-zinc-900 shrink-0"
                            >
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={closeEditor}
                                        className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors group"
                                    >
                                        <ChevronLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
                                        <span className="text-sm font-medium">返回策划</span>
                                    </button>

                                    <div className="h-4 w-px bg-zinc-800" />

                                    <h1 className="text-base font-semibold text-zinc-100 tracking-wide">
                                        第1集：末世重生：复仇清单
                                        <span className="ml-2 text-[10px] font-normal text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
                                            草稿自动保存
                                        </span>
                                    </h1>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        className="flex items-center gap-2 px-4 py-1.5 bg-white hover:bg-zinc-100 text-black text-xs font-bold rounded-lg transition-all active:scale-95 shadow-lg shadow-white/5"
                                        onClick={() => alert('导出功能即将上线')}
                                    >
                                        <Download className="size-3.5" />
                                        导出影片
                                    </button>
                                </div>
                            </motion.header>
                        )}
                    </AnimatePresence>

                    {/* 主体布局 */}
                    <div className="flex-1 flex overflow-hidden relative">
                        {/* 左侧：播放器核心区 (占据大部分空间) */}
                        <div className="flex-1 flex flex-col relative bg-[#0a0a0a]">
                            <MainPlayer />
                            {!isPresentationMode && <ControlBar />}
                            {!isPresentationMode && <FilmStrip />}
                        </div>

                        {/* 右侧设置面板 - 演示模式下隐藏 */}
                        <AnimatePresence>
                            {!isPresentationMode && (
                                <motion.div
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: 360, opacity: 1 }}
                                    exit={{ width: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-zinc-950 border-l border-zinc-900 flex flex-col z-10 overflow-hidden"
                                >
                                    <ShotSettings />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* 演示模式导航箭头 */}
                        {isPresentationMode && (
                            <>
                                {/* 左箭头 */}
                                {currentShotIndex > 0 && (
                                    <button
                                        onClick={() => setCurrentShotIndex(currentShotIndex - 1)}
                                        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 size-12 flex items-center justify-center bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full text-white/60 hover:text-white transition-all"
                                    >
                                        <ChevronLeft className="size-6" />
                                    </button>
                                )}
                                {/* 右箭头 */}
                                {currentShotIndex < shots.length - 1 && (
                                    <button
                                        onClick={() => setCurrentShotIndex(currentShotIndex + 1)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 size-12 flex items-center justify-center bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full text-white/60 hover:text-white transition-all"
                                    >
                                        <ChevronRight className="size-6" />
                                    </button>
                                )}
                                {/* 页码指示器 */}
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full">
                                    <span className="text-sm font-medium text-white">{currentShotIndex + 1}</span>
                                    <span className="text-sm text-zinc-500">/</span>
                                    <span className="text-sm text-zinc-400">{shots.length}</span>
                                </div>
                                {/* 退出按钮 */}
                                <button
                                    onClick={togglePresentationMode}
                                    className="absolute top-6 right-6 z-20 size-10 flex items-center justify-center bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full text-white/60 hover:text-white transition-all"
                                    title="退出放映模式"
                                >
                                    <Minimize2 className="size-5" />
                                </button>
                            </>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

// 中间控制栏 - 播放/放大按钮 + 进度条
function ControlBar() {
    const { isPlaying, setPlaying, shots, currentShotIndex, setCurrentShotIndex, togglePresentationMode, isPresentationMode } = useVideoEditorStore()

    // 计算总时长和当前时间 (简化版)
    const totalDuration = shots.reduce((acc, s) => acc + (s.duration || 5), 0)
    const currentTime = shots.slice(0, currentShotIndex).reduce((acc, s) => acc + (s.duration || 5), 0)

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = Math.floor(seconds % 60)
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    }

    // 计算当前进度百分比
    const progressPercent = totalDuration > 0 ? (currentTime / totalDuration) * 100 : 0

    // 点击进度条跳转
    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const percent = x / rect.width
        const targetTime = percent * totalDuration

        // 找到对应的分镜
        let accTime = 0
        for (let i = 0; i < shots.length; i++) {
            accTime += shots[i].duration || 5
            if (accTime >= targetTime) {
                setCurrentShotIndex(i)
                break
            }
        }
    }

    return (
        <div className="bg-zinc-950 border-t border-zinc-800/50 shrink-0 flex flex-col">
            {/* 进度条 */}
            <div
                className="h-1 w-full bg-zinc-800 cursor-pointer group"
                onClick={handleProgressClick}
            >
                <div
                    className="h-full bg-cyan-500 transition-all duration-300 relative"
                    style={{ width: `${progressPercent}%` }}
                >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 size-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                </div>
            </div>

            {/* 控制条 */}
            <div className="h-9 flex items-center justify-center relative">
                {/* 中间：播放控制 */}
                <div className="flex items-center gap-2.5">
                    <button
                        onClick={() => setPlaying(!isPlaying)}
                        className="size-6 flex items-center justify-center bg-white rounded-full text-black hover:scale-105 transition-transform"
                    >
                        {isPlaying ? <Pause className="size-2.5 fill-current" /> : <Play className="size-2.5 fill-current ml-0.5" />}
                    </button>
                    <div className="text-xs text-zinc-500 font-light tracking-wide">
                        <span className="text-white">{formatTime(currentTime)}</span>
                        <span className="opacity-40">/</span>
                        <span>{formatTime(totalDuration)}</span>
                    </div>
                </div>

                {/* 右侧：放大按钮 */}
                <button
                    className="absolute right-4 p-1.5 text-zinc-600 hover:text-zinc-400 transition-colors"
                    onClick={togglePresentationMode}
                    title={isPresentationMode ? "退出全屏" : "全屏"}
                >
                    {isPresentationMode ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
                </button>
            </div>
        </div>
    )
}
