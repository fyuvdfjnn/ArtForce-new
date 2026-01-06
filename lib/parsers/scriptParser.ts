import { Scene, Storyboard, Subject } from "@/store/useAppStore"

export interface ParsedScript {
    subjects: Subject[]
    scenes: Scene[]
    storyboards: Storyboard[]
}

export function parseScriptResponse(content: string): ParsedScript {
    if (!content) return { subjects: [], scenes: [], storyboards: [] }

    const subjects: Subject[] = []
    const scenes: Scene[] = []
    const storyboards: Storyboard[] = []

    const extractSection = (tags: string[]) => {
        for (const tag of tags) {
            // Flexible match for <tag>...</tag> or <tag>... at end of string
            const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)(?:<\\/${tag}>|$)`, 'i')
            const match = content.match(regex)
            if (match) return match[1]
        }
        return null
    }

    const roleContent = extractSection(['角色模块', '角色列表', '角色', 'Role', 'RoleSection'])
    const sceneContent = extractSection(['场景模块', '场景列表', '场景', 'Scene', 'SceneSection'])
    const sbContent = extractSection(['分镜模块', '分镜列表', '分镜', 'Storyboard', 'StoryboardSection'])

    // 1. Parse Characters
    if (roleContent) {
        const roleRegex = /(?:角色|Role)\s*\d*\s*[:：]?\s*([\s\S]*?)(?=(?:\n\s*(?:角色|Role)\s*\d+)|$)/gi
        let match
        let index = 0
        while ((match = roleRegex.exec(roleContent)) !== null) {
            const block = match[0].trim()
            if (!block) continue

            const nameMatch = block.match(/[:：](.*?)(?:\(|$|\n)/)
            const name = nameMatch ? nameMatch[1].trim() : `Character ${index + 1}`

            const promptMatch = block.match(/(?:提示词|Prompt)\s*[:：]\s*([\s\S]*?)(?=\n|$)/)
            const description = promptMatch ? promptMatch[1].trim() : block

            subjects.push({
                id: `char-${Date.now()}-${index++}`,
                name: name,
                type: 'character',
                description: description,
                imageUrl: ''
            })
        }
    }

    // 2. Parse Scenes
    if (sceneContent) {
        const sceneRegex = /(?:场景|Scene)\s*\d*\s*[:：]?\s*([\s\S]*?)(?=(?:\n\s*(?:场景|Scene)\s*\d+)|$)/gi
        let match
        let index = 0
        while ((match = sceneRegex.exec(sceneContent)) !== null) {
            const block = match[0].trim()
            if (!block) continue

            const nameMatch = block.match(/[:：](.*?)(?:\(|$|\n)/)
            const name = nameMatch ? nameMatch[1].trim() : `Scene ${index + 1}`

            const promptMatch = block.match(/(?:提示词|Prompt)\s*[:：]\s*([\s\S]*?)(?=\n|$)/)
            const description = promptMatch ? promptMatch[1].trim() : block

            scenes.push({
                id: `scene-${Date.now()}-${index++}`,
                name: name,
                description: description,
                imageUrl: ''
            })
        }
    }

    // 3. Parse Storyboards
    if (sbContent) {
        // Look for sections starting with "分镜"
        const sbRegex = /(?:分镜|Storyboard)\s*(\d+(?:-\d+)?)\s*[:：]?\s*([\s\S]*?)(?=(?:\n\s*(?:分镜|Storyboard)\s*\d+)|$)/gi
        let match
        let index = 0
        while ((match = sbRegex.exec(sbContent)) !== null) {
            const sequence = match[1]
            const block = match[2].trim()
            if (!block) continue

            const visualMatch = block.match(/(?:画面描述|Visual Description)\s*[:：]\s*([\s\S]*?)(?=\n|$)/i)
            const visualDescription = visualMatch ? visualMatch[1].trim() : ""
            const compositionMatch = block.match(/(?:构图设计|Composition)\s*[:：]\s*([\s\S]*?)(?=\n|$)/i)
            const cameraMatch = block.match(/(?:运镜调度|Camera Movement)\s*[:：]\s*([\s\S]*?)(?=\n|$)/i)
            const charMatch = block.match(/(?:配音角色|Character)\s*[:：]\s*([\s\S]*?)(?=\n|$)/i)
            const dialogueMatch = block.match(/(?:台词内容|Dialogue)\s*[:：]\s*([\s\S]*?)(?=\n|$)/i)
            const dialogue = dialogueMatch ? dialogueMatch[1].trim() : ""

            // Skip empty storyboards
            if (!visualDescription && !dialogue) {
                console.warn(`Skipping empty storyboard block: ${sequence}`)
                continue
            }

            const sceneRefMatch = block.match(/(?:关联场景|Related Scene)\s*[:：]\s*(.*?)(?:\n|$)/)
            const sceneRefName = sceneRefMatch ? sceneRefMatch[1].trim() : ''

            const matchedScene = scenes.find(s => sceneRefName.includes(s.name) || s.description.includes(sceneRefName))
            const sceneId = matchedScene ? matchedScene.id : (scenes[0]?.id || '')

            storyboards.push({
                id: `sb-${Date.now()}-${index++}`,
                sceneId: sceneId,
                sequence: sequence.trim().replace(/\s+/g, ''),
                visualDescription: visualDescription || block,
                composition: compositionMatch ? compositionMatch[1].trim() : '',
                cameraMovement: cameraMatch ? cameraMatch[1].trim() : '',
                character: charMatch ? charMatch[1].trim() : '',
                dialogue: dialogue,
                imageUrl: ''
            })
        }
    }

    return { subjects, scenes, storyboards }
}
