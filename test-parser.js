
const mockContent = `
<角色模块>
角色1：林默
外貌：...
</角色模块>

<场景模块>
场景1：仓库
道具：...
</场景模块>

<分镜模块>
分镜 1
1. 小说原文：...
5. 分镜图片生成提示词：
  - 景别描述：特写

分镜   2
1. 小说原文：...
4. 关联场景：仓库
</分镜模块>
`;

// Updated function from scriptParser.ts
function parseScriptResponse(content) {
    if (!content) return { subjects: [], scenes: [], storyboards: [] }

    const subjects = []
    const scenes = []
    const storyboards = []

    // 1. Parse Characters <角色模块>
    const roleMatch = content.match(/<角色模块>([\s\S]*?)<\/角色模块>/)
    if (roleMatch) {
        // ... (omitted)
    }

    // 2. Parse Scenes <场景模块>
    const sceneMatch = content.match(/<场景模块>([\s\S]*?)<\/场景模块>/)
    if (sceneMatch) {
        const sceneContent = sceneMatch[1]
        const scenesList = sceneContent.split(/\n(?=\s*(?:场景|Scene)\s*\d+)/).filter(s => s.trim())

        scenesList.forEach((sceneBlock, index) => {
            if (!sceneBlock.trim()) return
            const nameMatch = sceneBlock.match(/[:：](.*?)(?:\(|$|\n)/)
            const name = nameMatch ? nameMatch[1].trim() : `Scene ${index + 1}`
            scenes.push({ id: `scene-${index}`, name, description: sceneBlock.trim() })
        })
    }

    // 3. Parse Storyboards <分镜模块>
    const storyboardMatch = content.match(/<分镜模块>([\s\S]*?)<\/分镜模块>/)
    if (storyboardMatch) {
        const sbContent = storyboardMatch[1]
        console.log("SB Content length:", sbContent.length)

        // Debug regex
        const splitRegex = /\n(?=\s*(?:分镜|Storyboard)\s*\d+)/
        const sbList = sbContent.split(splitRegex).filter(s => s.trim())
        console.log("Split items:", sbList.length)

        sbList.forEach((sbBlock, index) => {
            console.log(`Block ${index} start:`, sbBlock.substring(0, 20))
            if (!sbBlock.trim()) return

            // Extract prompt "5. 分镜图片生成提示词："
            const promptMatch = sbBlock.match(/(?:分镜图片生成提示词|Image Prompt)\s*[:：]\s*([\s\S]*?)(?=\n\d+\.|$)/)
            console.log(`Block ${index} prompt match:`, !!promptMatch)

            const imagePrompt = promptMatch ? promptMatch[1].trim() : ''

            // Extract scene reference "4. 关联场景：" to link ID
            const sceneRefMatch = sbBlock.match(/(?:关联场景|Related Scene)\s*[:：]\s*(.*?)(?:\n|$)/)
            const sceneRefName = sceneRefMatch ? sceneRefMatch[1].trim() : ''

            // Find matching scene ID
            const matchedScene = scenes.find(s => sceneRefName.includes(s.name) || s.description.includes(sceneRefName))
            const sceneId = matchedScene ? matchedScene.id : (scenes[0]?.id || '')

            storyboards.push({
                id: `sb-${Date.now()}-${index}`,
                sceneId: sceneId,
                description: sbBlock.trim(),
                imageUrl: '',
                sequence: index + 1
            })
        })
    }

    return { subjects, scenes, storyboards }
}

const result = parseScriptResponse(mockContent);
console.log("Storyboards found:", result.storyboards.length);
