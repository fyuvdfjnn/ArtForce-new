import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Role = 'user' | 'assistant'

export interface Message {
    id: string
    role: Role
    content: string
    timestamp: number
}

export interface Subject {
    id: string
    name: string
    type: 'character' | 'item'
    description: string
    imageUrl?: string
}

export interface Scene {
    id: string
    name: string
    description: string
    imageUrl?: string
}

export interface Storyboard {
    id: string
    sceneId: string
    sequence: string // Changed to string to support "01-1" style
    visualDescription: string // 画面描述
    composition: string // 构图设计
    cameraMovement: string // 运镜调度
    character: string // 配音角色
    dialogue: string // 台词内容
    imageUrl?: string
}

// 记录触发重新生成的目标资产
export interface RegenerationTarget {
    type: 'subject' | 'storyboard'
    id: string
}

interface AppState {
    messages: Message[]
    subjects: Subject[]
    scenes: Scene[]
    storyboards: Storyboard[]
    chatInput: string
    chatMode: 'chat' | 'image'
    regenerationTarget: RegenerationTarget | null // 记录触发重新生成的资产
    addMessage: (role: Role, content: string) => void
    addSubject: (subject: Subject) => void
    addSubjects: (subjects: Subject[]) => void
    addScenes: (scenes: Scene[]) => void
    addStoryboards: (storyboards: Storyboard[]) => void
    setSubjects: (subjects: Subject[]) => void
    setScenes: (scenes: Scene[]) => void
    setStoryboards: (storyboards: Storyboard[]) => void
    updateSubject: (id: string, updates: Partial<Subject>) => void
    updateScene: (id: string, updates: Partial<Scene>) => void
    updateStoryboard: (id: string, updates: Partial<Storyboard>) => void
    setChatInput: (input: string) => void
    setChatMode: (mode: 'chat' | 'image') => void
    setRegenerationTarget: (target: RegenerationTarget | null) => void
    clearAll: () => void // 清空所有数据
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            messages: [
                {
                    id: '1',
                    role: 'assistant',
                    content: 'Hello! I am your AI Director. Please paste your novel plot or describe the story you want to create.',
                    timestamp: 0
                }
            ],
            subjects: [],
            scenes: [],
            storyboards: [],
            chatInput: "",
            chatMode: 'chat',
            regenerationTarget: null,
            addMessage: (role, content) => set((state) => ({
                messages: [...state.messages, { id: Date.now().toString(), role, content, timestamp: Date.now() }]
            })),
            addSubject: (subject) => set((state) => ({
                subjects: [...state.subjects, subject]
            })),
            addSubjects: (newSubjects) => set((state) => {
                const currentSubjects = [...state.subjects];
                newSubjects.forEach(newSub => {
                    const normalizedNewName = newSub.name.trim().replace(/\s+/g, ' ');
                    const exists = currentSubjects.some(s => s.name.trim().replace(/\s+/g, ' ') === normalizedNewName);
                    if (!exists) {
                        currentSubjects.push(newSub);
                    }
                });
                return { subjects: currentSubjects };
            }),
            addScenes: (newScenes) => set((state) => {
                const currentScenes = [...state.scenes];
                newScenes.forEach(newScene => {
                    const normalizedNewName = newScene.name.trim().replace(/\s+/g, ' ');
                    const exists = currentScenes.some(s => s.name.trim().replace(/\s+/g, ' ') === normalizedNewName);
                    if (!exists) {
                        currentScenes.push(newScene);
                    }
                });
                return { scenes: currentScenes };
            }),
            addStoryboards: (newStoryboards) => set((state) => {
                let currentStoryboards = [...state.storyboards];
                newStoryboards.forEach(ns => {
                    const normalizedSeq = String(ns.sequence).trim().replace(/\s+/g, '');
                    currentStoryboards = currentStoryboards.filter(sb => String(sb.sequence).trim().replace(/\s+/g, '') !== normalizedSeq);
                    currentStoryboards.push(ns);
                });
                return { storyboards: currentStoryboards };
            }),
            setSubjects: (subjects) => set({ subjects }),
            setScenes: (scenes) => set({ scenes }),
            setStoryboards: (storyboards) => set({ storyboards }),
            updateSubject: (id, updates) => set((state) => ({
                subjects: state.subjects.map((s) => (s.id === id ? { ...s, ...updates } : s))
            })),
            updateScene: (id, updates) => set((state) => ({
                scenes: state.scenes.map((s) => (s.id === id ? { ...s, ...updates } : s))
            })),
            updateStoryboard: (id, updates) => set((state) => ({
                storyboards: state.storyboards.map((s) => (s.id === id ? { ...s, ...updates } : s))
            })),
            setChatInput: (chatInput) => set({ chatInput }),
            setChatMode: (chatMode) => set({ chatMode }),
            setRegenerationTarget: (regenerationTarget) => set({ regenerationTarget }),
            clearAll: () => set({
                messages: [
                    {
                        id: '1',
                        role: 'assistant',
                        content: 'Hello! I am your AI Director. Please paste your novel plot or describe the story you want to create.',
                        timestamp: 0
                    }
                ],
                subjects: [],
                scenes: [],
                storyboards: [],
                chatInput: "",
                chatMode: 'chat',
                regenerationTarget: null,
            }),
        }),
        {
            name: 'artforce-storage',
        }
    )
)
