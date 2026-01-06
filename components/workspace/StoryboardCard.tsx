"use client"

import * as React from "react"
import { Storyboard } from "@/store/useAppStore"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface StoryboardCardProps {
    storyboard: Storyboard
}

export function StoryboardCard({ storyboard }: StoryboardCardProps) {
    const hasImage = !!storyboard.imageUrl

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
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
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
