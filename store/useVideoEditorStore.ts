import { create } from 'zustand'

export interface Shot {
    id: string
    sequence: string
    imageUrl?: string
    dialogue?: string      // 关联的台词
    duration: number       // 默认3秒

    // AI生成参数
    prompt?: string        // 提示词
    cameraMove?: string    // 运镜 (e.g., "Pan Left")
    motionScale?: number   // 运动幅度 1-10

    // 生成结果
    videoUrl?: string      // 生成后的视频地址
    isGenerating?: boolean // 是否正在生成中
}

interface VideoEditorState {
    isOpen: boolean
    isPlaying: boolean
    isPresentationMode: boolean
    currentShotIndex: number
    shots: Shot[]

    // Actions
    openEditor: () => void
    closeEditor: () => void
    setPlaying: (playing: boolean) => void
    setCurrentShotIndex: (index: number) => void

    // Shot Actions
    setShots: (shots: Shot[]) => void
    updateShot: (id: string, updates: Partial<Shot>) => void
    reorderShots: (fromIndex: number, toIndex: number) => void

    // Utility
    initFromStoryboards: (storyboards: any[]) => void
    togglePresentationMode: () => void
}

export const useVideoEditorStore = create<VideoEditorState>((set, get) => ({
    isOpen: false,
    isPlaying: false,
    isPresentationMode: false,
    currentShotIndex: 0,
    shots: [],

    openEditor: () => set({ isOpen: true, isPlaying: false, isPresentationMode: false, currentShotIndex: 0 }),
    closeEditor: () => set({ isOpen: false, isPlaying: false, isPresentationMode: false }),

    setPlaying: (playing) => set({ isPlaying: playing }),
    setCurrentShotIndex: (index) => set({ currentShotIndex: index }),

    setShots: (shots) => set({ shots }),

    updateShot: (id, updates) => set((state) => ({
        shots: state.shots.map(s => s.id === id ? { ...s, ...updates } : s)
    })),

    reorderShots: (fromIndex, toIndex) => set((state) => {
        const newShots = [...state.shots]
        const [moved] = newShots.splice(fromIndex, 1)
        newShots.splice(toIndex, 0, moved)
        return { shots: newShots }
    }),

    initFromStoryboards: (storyboards) => {
        // 过滤掉没有图片的分镜? 或者保留占位? 保留占位更好，显示"待生成"
        const shots: Shot[] = storyboards.map(sb => ({
            id: sb.id,
            sequence: sb.sequence,
            imageUrl: sb.imageUrl,
            dialogue: sb.dialogue,
            duration: 3, // 默认均分3秒
            prompt: sb.visualDescription, // 默认用视觉描述作为提示词
            cameraMove: sb.cameraMovement || 'Static',
            motionScale: 5
        })).sort((a, b) => String(a.sequence).localeCompare(String(b.sequence)))

        set({ shots, currentShotIndex: 0 })
    },

    togglePresentationMode: () => set((state) => ({ isPresentationMode: !state.isPresentationMode }))
}))
