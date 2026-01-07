import * as React from "react"
import { Pencil, RefreshCw, Paintbrush, ZoomIn, Loader2 } from "lucide-react"
import { Storyboard, useAppStore } from "@/store/useAppStore"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { generateImage } from "@/lib/api/image"

interface StoryboardCardProps {
    storyboard: Storyboard
}

export function StoryboardCard({ storyboard }: StoryboardCardProps) {
    const [isGenerating, setIsGenerating] = React.useState(false)
    const updateStoryboard = useAppStore((state) => state.updateStoryboard)
    const setChatInput = useAppStore((state) => state.setChatInput)
    const setChatMode = useAppStore((state) => state.setChatMode)
    const hasImage = !!storyboard.imageUrl

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation()
        const prompt = `${storyboard.visualDescription}${storyboard.composition ? `, ${storyboard.composition}` : ''}${storyboard.cameraMovement ? `, ${storyboard.cameraMovement}` : ''}`
        setChatInput(prompt)
        setChatMode('image')
    }

    const handleRegenerate = async (e: React.MouseEvent) => {
        e.stopPropagation()
        if (isGenerating) return
        setIsGenerating(true)
        try {
            const prompt = `${storyboard.visualDescription}${storyboard.composition ? `, ${storyboard.composition}` : ''}${storyboard.cameraMovement ? `, ${storyboard.cameraMovement}` : ''}`
            const result = await generateImage(prompt)
            if (result.url) {
                updateStoryboard(storyboard.id, { imageUrl: result.url })
            }
        } catch (error) {
            console.error("Failed to regenerate storyboard image:", error)
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <Card className="group relative overflow-hidden rounded-xl border-0 bg-zinc-900 aspect-[2/3] shadow-none flex flex-col hover:ring-1 hover:ring-cyan-500/50 transition-all">
            {hasImage ? (
                <>
                    {/* Image Mode - Identical to Assets */}
                    <div className="absolute inset-0 w-full h-full">
                        <img
                            src={storyboard.imageUrl}
                            alt={`分镜 ${storyboard.sequence}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />

                    {/* Edit Button - Top Right */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleEdit}
                            className="h-9 w-9 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                            title="编辑"
                        >
                            <Pencil className="size-4" />
                        </Button>
                    </div>

                    {/* Action Buttons - Left Center */}
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleRegenerate}
                            disabled={isGenerating}
                            className="h-8 w-8 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm disabled:opacity-50"
                            title="重新生成"
                        >
                            {isGenerating ? (
                                <Loader2 className="size-3.5 animate-spin" />
                            ) : (
                                <RefreshCw className="size-3.5" />
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                            title="局部重绘"
                        >
                            <Paintbrush className="size-3.5" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                            title="高清放大"
                        >
                            <ZoomIn className="size-3.5" />
                        </Button>
                    </div>

                    {/* Bottom bar - Pure Image Mode */}
                    <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between">
                        <span className="text-lg font-medium text-white truncate px-1">
                            分镜 {storyboard.sequence}
                        </span>
                    </div>
                </>
            ) : (
                <>
                    {/* Text Mode - Scrollable Script */}
                    <div className="flex-1 w-full px-3.5 py-3.5 mb-9 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className="space-y-3.5 pb-4">
                            {/* Visual Description */}
                            <div>
                                <div className="text-[10px] uppercase tracking-wider text-muted-foreground/60 font-bold mb-1">画面描述</div>
                                <div className="text-sm text-zinc-100 leading-relaxed font-medium">{storyboard.visualDescription}</div>
                            </div>

                            {/* Composition & Camera */}
                            {(storyboard.composition || storyboard.cameraMovement) && (
                                <div>
                                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground/60 font-bold mb-1">运镜调度 / 构图</div>
                                    <div className="text-xs text-zinc-400 leading-relaxed">
                                        {[storyboard.cameraMovement, storyboard.composition].filter(Boolean).join(' | ')}
                                    </div>
                                </div>
                            )}

                            {/* Character & Dialogue */}
                            {(storyboard.character || storyboard.dialogue) && (
                                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                                    <div className="text-[10px] uppercase tracking-wider text-cyan-400/70 font-bold mb-1">台词 ( {storyboard.character || '角色'} )</div>
                                    <div className="text-sm text-zinc-100 font-medium leading-relaxed italic">
                                        “{storyboard.dialogue}”
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bottom bar - Text Mode refined title */}
                    <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex items-center justify-between pointer-events-none">
                        <span className="text-sm font-semibold text-white/90 truncate px-1">
                            分镜 {storyboard.sequence}
                        </span>
                    </div>
                </>
            )}
        </Card>
    )
}
