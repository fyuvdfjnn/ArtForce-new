"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Download, ChevronLeft } from "lucide-react"
import { useVideoEditorStore } from "@/store/useVideoEditorStore"
import { MainPlayer } from "./MainPlayer"
import { FilmStrip } from "./FilmStrip"
import { ShotSettings } from "./ShotSettings"

export function VideoEditorModal() {
    const { isOpen, closeEditor } = useVideoEditorStore()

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
                    {/* 顶部导航栏 - 浮动在上方 */}
                    {/* 顶部导航栏 - 改为标准布局而非绝对定位，避免遮挡 */}
                    <header className="h-14 flex items-center justify-between px-6 z-20 bg-black border-b border-zinc-900 shrink-0">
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
                                className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-[11px] font-medium rounded-lg transition-colors border border-zinc-800"
                            >
                                开通会员
                            </button>
                            <button
                                className="flex items-center gap-2 px-4 py-1.5 bg-white hover:bg-zinc-100 text-black text-xs font-bold rounded-lg transition-all active:scale-95 shadow-lg shadow-white/5"
                                onClick={() => alert('导出功能即将上线')}
                            >
                                <Download className="size-3.5" />
                                导出影片
                            </button>
                        </div>
                    </header>

                    {/* 主体布局 */}
                    <div className="flex-1 flex overflow-hidden">
                        {/* 左侧：播放器核心区 (占据大部分空间) */}
                        <div className="flex-1 flex flex-col relative bg-[#1c1c1e]">
                            <MainPlayer />
                            <FilmStrip />
                        </div>

                        {/* 右侧设置面板 - 稍微加宽一点避免拥挤 */}
                        <div className="w-[360px] bg-zinc-950 border-l border-zinc-900 flex flex-col z-10">
                            <ShotSettings />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
