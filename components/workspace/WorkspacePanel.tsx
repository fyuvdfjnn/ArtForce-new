"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAppStore } from "@/store/useAppStore"
import { SubjectCard } from "@/components/workspace/SubjectCard"
import { SceneCard } from "@/components/workspace/SceneCard"
import { StoryboardCard } from "@/components/workspace/StoryboardCard"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Wand2, Loader2 } from "lucide-react"
import { generateImage } from "@/lib/api/image"
import { VideoEditorModal } from "@/components/video-editor"
import { useVideoEditorStore } from "@/store/useVideoEditorStore"

export function WorkspacePanel() {
    const { subjects, scenes, storyboards, updateStoryboard } = useAppStore()
    const { openEditor, initFromStoryboards } = useVideoEditorStore()
    const [generatingScenes, setGeneratingScenes] = React.useState<string[]>([])

    const handleOpenVideoEditor = () => {
        // 将storyboards数据初始化到视频编辑器
        initFromStoryboards(storyboards)
        openEditor()
    }

    const handleBatchGenerate = async (sceneId: string) => {

        const sceneStoryboards = storyboards.filter(sb => sb.sceneId === sceneId)
        if (sceneStoryboards.length === 0 || generatingScenes.includes(sceneId)) return

        setGeneratingScenes(prev => [...prev, sceneId])

        try {
            // Process storyboards in the scene
            await Promise.all(sceneStoryboards.map(async (sb) => {
                // Skip if already has image
                if (sb.imageUrl) return

                try {
                    const result = await generateImage(sb.visualDescription)
                    if (result.url) {
                        updateStoryboard(sb.id, { imageUrl: result.url })
                    }
                } catch (err) {
                    console.error(`Failed to generate image for storyboard ${sb.sequence}:`, err)
                }
            }))
        } finally {
            setGeneratingScenes(prev => prev.filter(id => id !== sceneId))
        }
    }

    return (
        <div className="h-full w-full bg-background flex flex-col">
            <Tabs defaultValue="assets" className="h-full w-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-4">
                    <TabsList>
                        <TabsTrigger value="assets">Assets</TabsTrigger>
                        <TabsTrigger value="storyboard">Storyboard</TabsTrigger>
                    </TabsList>

                    <button
                        onClick={handleOpenVideoEditor}
                        className="group flex items-center gap-2 px-5 py-2 bg-black border border-cyan-400/50 rounded-full hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all active:scale-95"
                    >
                        <svg
                            className="text-cyan-400"
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="m22 8-6 4 6 4V8Z" /><rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
                        </svg>
                        <span className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
                            生成视频
                        </span>
                    </button>
                </div>

                <TabsContent value="assets" className="flex-1 mt-0 overflow-hidden">
                    <ScrollArea className="h-full w-full">
                        <div className="p-4 space-y-8">
                            <div>
                                <div className="mb-4 text-sm font-medium text-muted-foreground px-1">主体列表</div>
                                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {subjects.map((subject) => (
                                        <SubjectCard key={subject.id} subject={subject} />
                                    ))}
                                    {/* Fallback if empty */}
                                    {subjects.length === 0 && (
                                        <div className="col-span-full py-10 text-center text-muted-foreground">
                                            No characters generated yet.
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="mb-4 text-sm font-medium text-muted-foreground px-1">场景列表</div>
                                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {scenes.map((scene) => (
                                        <SceneCard key={scene.id} scene={scene} />
                                    ))}
                                    {/* Fallback if empty */}
                                    {scenes.length === 0 && (
                                        <div className="col-span-full py-10 text-center text-muted-foreground">
                                            No scenes generated yet.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </TabsContent>
                <TabsContent value="storyboard" className="flex-1 mt-0 overflow-hidden">
                    <ScrollArea className="h-full w-full">
                        <div className="p-4 flex flex-col gap-8">
                            {scenes.map((scene) => {
                                const sceneStoryboards = storyboards.filter(sb => sb.sceneId === scene.id);
                                if (sceneStoryboards.length === 0) return null;

                                return (
                                    <div key={scene.id} className="space-y-4">
                                        <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                                            <div className="flex items-center gap-3">
                                                <div className="h-2 w-2 rounded-full bg-primary" />
                                                <h3 className="text-lg font-semibold text-zinc-100">
                                                    {scene.name}
                                                </h3>
                                                <span className="text-sm text-zinc-500 font-normal ml-2">
                                                    ({sceneStoryboards.length} 个分镜)
                                                </span>
                                            </div>

                                            <button
                                                onClick={() => handleBatchGenerate(scene.id)}
                                                disabled={generatingScenes.includes(scene.id)}
                                                className="flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all disabled:opacity-50 group"
                                            >
                                                {generatingScenes.includes(scene.id) ? (
                                                    <Loader2 className="size-3 animate-spin text-cyan-400" />
                                                ) : (
                                                    <Wand2 className="size-3 text-cyan-400 group-hover:scale-110 transition-transform" />
                                                )}
                                                <span className="text-xs font-bold text-cyan-400">一键生成</span>
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                                            {sceneStoryboards.sort((a, b) => String(a.sequence).localeCompare(String(b.sequence))).map((sb) => (
                                                <StoryboardCard key={sb.id} storyboard={sb} />
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Handle storyboards without a specific scene or unmatched */}
                            {(() => {
                                const matchedSceneIds = scenes.map(s => s.id);
                                const unassignedStoryboards = storyboards.filter(sb => !matchedSceneIds.includes(sb.sceneId));
                                if (unassignedStoryboards.length === 0) return null;

                                return (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 pb-2 border-b border-zinc-800">
                                            <div className="h-2 w-2 rounded-full bg-zinc-600" />
                                            <h3 className="text-lg font-semibold text-zinc-400">
                                                未分类场景
                                            </h3>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                                            {unassignedStoryboards.map((sb) => (
                                                <StoryboardCard key={sb.id} storyboard={sb} />
                                            ))}
                                        </div>
                                    </div>
                                );
                            })()}
                            {storyboards.length === 0 && (
                                <div className="col-span-full py-20 text-center text-muted-foreground border border-dashed rounded-lg">
                                    No storyboards generated yet. Please chat with AI to create a script.
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </TabsContent>
            </Tabs>

            {/* 视频编辑器模态框 */}
            <VideoEditorModal />
        </div>
    )
}
