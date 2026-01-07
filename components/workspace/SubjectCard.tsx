"use client"

import * as React from "react"
import { Volume2, User, Package, Pencil, RefreshCw, Paintbrush, ZoomIn, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Subject, useAppStore } from "@/store/useAppStore"
import { generateImage } from "@/lib/api/image"
import { cn } from "@/lib/utils"

interface SubjectCardProps {
    subject: Subject
}

export function SubjectCard({ subject }: SubjectCardProps) {
    const [isGenerating, setIsGenerating] = React.useState(false)
    const updateSubject = useAppStore((state) => state.updateSubject)
    const setChatInput = useAppStore((state) => state.setChatInput)
    const setChatMode = useAppStore((state) => state.setChatMode)

    const handleEdit = () => {
        setChatInput(subject.description)
        setChatMode('image')
    }

    const handleRegenerate = async () => {
        if (isGenerating) return
        setIsGenerating(true)
        try {
            const result = await generateImage(subject.description)
            if (result.url) {
                updateSubject(subject.id, { imageUrl: result.url })
            }
        } catch (error) {
            console.error("Failed to regenerate subject image:", error)
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <Card className="group relative overflow-hidden rounded-xl border-0 bg-muted aspect-[2/3] shadow-none">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                {subject.imageUrl ? (
                    <img
                        src={subject.imageUrl}
                        alt={subject.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-zinc-500">
                        {isGenerating ? (
                            <Loader2 className="size-12 animate-spin text-primary/50" />
                        ) : (
                            subject.type === 'character' ? <User className="size-12" /> : <Package className="size-12" />
                        )}
                    </div>
                )}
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

            {/* Content Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between">
                <span className="text-lg font-medium text-white truncate px-1">
                    {subject.name}
                </span>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/20 rounded-full"
                >
                    <Volume2 className="size-5" />
                </Button>
            </div>
        </Card>
    )
}

