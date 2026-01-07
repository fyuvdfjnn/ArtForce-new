"use client"

import * as React from "react"
import { useVideoEditorStore } from "@/store/useVideoEditorStore"
import { Wand2, Video, Move, AlignLeft } from "lucide-react"

export function ShotSettings() {
    const { shots, currentShotIndex, updateShot } = useVideoEditorStore()
    const shot = shots[currentShotIndex]

    const handleGenerate = async () => {
        if (!shot || !shot.prompt || !shot.imageUrl) {
            alert('请确保已设置提示词和图片')
            return
        }

        try {
            updateShot(shot.id, { isGenerating: true })

            // 1. 提交任务
            const response = await fetch('/api/video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: shot.prompt,
                    imageUrl: shot.imageUrl,
                    cameraMove: shot.cameraMove
                })
            })

            const data = await response.json()

            if (data.url) {
                // 如果后端直接返回了 URL (同步)
                updateShot(shot.id, { videoUrl: data.url, isGenerating: false })
                alert('视频生成成功！')
                return
            }

            if (data.taskId) {
                console.log('Video task submitted:', data.taskId)

                // 2. 异步轮询
                const checkStatus = async (): Promise<string | null> => {
                    try {
                        const statusRes = await fetch(`/api/video?taskId=${data.taskId}`)
                        const statusData = await statusRes.json()

                        console.log('Status check detail:', statusData)

                        // 递归查找响应中的 URL 的辅助函数
                        const findUrl = (obj: any): string | null => {
                            if (!obj || typeof obj !== 'object') return null
                            if (typeof obj.url === 'string' && (obj.url.startsWith('http') || obj.url.startsWith('https'))) return obj.url
                            if (typeof obj.video_url === 'string') return obj.video_url

                            for (const key in obj) {
                                const result = findUrl(obj[key])
                                if (result) return result
                            }
                            return null
                        }

                        // 检查状态 (Volcengine Ark v3 可能在 data.status 或 status)
                        const status = (statusData.status || statusData.data?.status || '').toLowerCase()

                        // 只要有 URL 且状态是成功的
                        if (status === 'succeeded' || status === 'completed' || status === 'success' || status === 'done') {
                            const foundUrl = findUrl(statusData)
                            if (foundUrl) return foundUrl
                        }

                        if (status === 'failed' || status === 'error') {
                            throw new Error(statusData.error || statusData.message || '生成失败')
                        }

                        return null
                    } catch (e) {
                        console.error('Check status error:', e)
                        throw e
                    }
                }

                // 每 4 秒查询一次，最多 90 次 (约 6 分钟)
                let attempts = 0
                const maxAttempts = 90

                const poll = async () => {
                    attempts++
                    console.log(`Polling attempt ${attempts}/${maxAttempts}...`)

                    if (attempts > maxAttempts) {
                        updateShot(shot.id, { isGenerating: false })
                        alert('生成超时（6分钟），任务可能仍在后台处理，请稍后刷新查看')
                        return
                    }

                    try {
                        const videoUrl = await checkStatus()
                        if (videoUrl) {
                            updateShot(shot.id, { videoUrl, isGenerating: false })
                            alert('视频生成成功！')
                        } else {
                            // 继续轮询
                            setTimeout(poll, 4000)
                        }
                    } catch (error) {
                        updateShot(shot.id, { isGenerating: false })
                        alert(`生成失败: ${error instanceof Error ? error.message : '未知错误'}`)
                    }
                }

                // 首次等待 3 秒后开始轮询（给服务器时间处理）
                setTimeout(poll, 3000)
            } else {
                throw new Error(data.error || '任务提交失败')
            }
        } catch (error) {
            console.error('Generation failed:', error)
            alert(`生成失败: ${error instanceof Error ? error.message : '未知错误'}`)
            updateShot(shot.id, { isGenerating: false })
        }
    }

    if (!shot) return null

    return (
        <div className="h-full flex flex-col text-sm">
            {/* 标题 */}
            <div className="px-5 py-4 border-b border-zinc-800">
                <h3 className="font-semibold text-zinc-100 flex items-center gap-2">
                    <Video className="size-4 text-cyan-500" />
                    分镜 #{shot.sequence}
                </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-8">
                {/* 1. 提示词区 */}
                <div className="space-y-3">
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-400 uppercase tracking-wider">
                        <span>视频提示词 (Prompt)</span>
                        <button
                            onClick={() => alert('提示词优化功能开发中...')}
                            className="p-1 hover:bg-zinc-800 rounded transition-colors group"
                            title="优化提示词"
                        >
                            <Wand2 className="size-3.5 text-cyan-500 group-hover:scale-110 transition-transform" />
                        </button>
                    </label>
                    <textarea
                        value={shot.prompt || ''}
                        onChange={(e) => updateShot(shot.id, { prompt: e.target.value })}
                        className="w-full h-56 bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 text-zinc-300 placeholder:text-zinc-600 text-xs leading-relaxed focus:outline-none focus:border-cyan-500/50 focus:bg-zinc-900 transition-all resize-none"
                        placeholder="描述视频画面，例如：慢镜头，特写，光影流转..."
                    />
                </div>

                {/* 2. 运镜控制 */}
                <div className="space-y-3">
                    <label className="flex items-center gap-2 text-xs font-medium text-zinc-400 uppercase tracking-wider">
                        <Move className="size-3" />
                        <span>运镜 (Camera)</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                        {['Static', 'Zoom In', 'Zoom Out', 'Pan Left', 'Pan Right', 'Tilt Up'].map((move) => (
                            <button
                                key={move}
                                onClick={() => updateShot(shot.id, { cameraMove: move })}
                                className={`py-2 px-1 rounded border text-[10px] font-medium transition-all ${shot.cameraMove === move
                                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
                                    }`}
                            >
                                {move}
                            </button>
                        ))}
                    </div>
                </div>


                {/* 3. 对白台词 */}
                <div className="pt-4 border-t border-zinc-800 space-y-3">
                    <label className="flex items-center gap-2 text-xs font-medium text-zinc-400 uppercase tracking-wider">
                        <AlignLeft className="size-3" />
                        <span>对白 (Dialogue)</span>
                    </label>
                    <textarea
                        value={shot.dialogue || ''}
                        onChange={(e) => updateShot(shot.id, { dialogue: e.target.value })}
                        className="w-full h-20 bg-zinc-900/30 border border-zinc-800 rounded-lg p-3 text-zinc-400 text-xs resize-none focus:outline-none focus:border-zinc-600"
                        placeholder="此分镜的台词..."
                    />
                </div>
            </div>

            {/* 底部生成按钮 - 压到底部 */}
            <div className="px-5 pt-5 pb-2 border-t border-zinc-900 bg-zinc-900/50">
                <button
                    onClick={handleGenerate}
                    disabled={shot.isGenerating}
                    className={`w-full py-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold text-sm rounded-lg shadow-lg shadow-cyan-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${shot.isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {shot.isGenerating ? (
                        <div className="flex items-center gap-2">
                            <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>生成中...</span>
                        </div>
                    ) : (
                        <>
                            <Wand2 className="size-4" />
                            <span>生成此分镜视频</span>
                        </>
                    )}
                </button>
                <div className="mt-2.5 text-center text-[10px] text-zinc-600 uppercase tracking-tight">
                    消耗 10 积分 · 预计耗时 15s
                </div>
            </div>
        </div>
    )
}
