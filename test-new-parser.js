
function parseScriptResponse(content) {
    if (!content) return { subjects: [], scenes: [], storyboards: [] }

    const subjects = []
    const scenes = []
    const storyboards = []

    const extractSection = (tags) => {
        for (const tag of tags) {
            const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)(?:<\\/${tag}>|$)`, 'i')
            const match = content.match(regex)
            if (match) return match[1]
        }
        return null
    }

    const roleContent = extractSection(['角色模块', '角色列表', '角色', 'Role', 'Subjects'])
    const sceneContent = extractSection(['场景模块', '场景列表', '场景', 'Scene', 'Scenes'])
    const sbContent = extractSection(['分镜模块', '分镜列表', '分镜', 'Storyboard', 'Storyboards'])

    if (roleContent) {
        const roleRegex = /(?:角色|Role)\s*\d*\s*[:：]?\s*([\s\S]*?)(?=(?:\n\s*(?:角色|Role)\s*\d+)|$)/gi
        let match
        let index = 0
        while ((match = roleRegex.exec(roleContent)) !== null) {
            const block = match[0].trim()
            const nameMatch = block.match(/[:：](.*?)(?:\(|$|\n)/)
            const name = nameMatch ? nameMatch[1].trim() : `Character ${index + 1}`
            subjects.push({ id: `char-${Date.now()}-${index++}`, name, type: 'character', description: block })
        }
    }

    if (sceneContent) {
        const sceneRegex = /(?:场景|Scene)\s*\d*\s*[:：]?\s*([\s\S]*?)(?=(?:\n\s*(?:场景|Scene)\s*\d+)|$)/gi
        let match
        let index = 0
        while ((match = sceneRegex.exec(sceneContent)) !== null) {
            const block = match[0].trim()
            const nameMatch = block.match(/[:：](.*?)(?:\(|$|\n)/)
            const name = nameMatch ? nameMatch[1].trim() : `Scene ${index + 1}`
            scenes.push({ id: `scene-${Date.now()}-${index++}`, name, description: block })
        }
    }

    if (sbContent) {
        const sbRegex = /(?:分镜|Storyboard)\s*\d+\s*[:：]?\s*([\s\S]*?)(?=(?:\n\s*(?:分镜|Storyboard)\s*\d+)|$)/gi
        let match
        let index = 0
        while ((match = sbRegex.exec(sbContent)) !== null) {
            const block = match[0].trim()
            storyboards.push({ id: `sb-${Date.now()}-${index++}`, description: block, sequence: index })
        }
    }

    return { subjects, scenes, storyboards }
}

const mockContent = `
<分镜模块>
分镜1
小说原文：特写：一沓房产抵押文件被干脆利落地签上“林沐”的名字。
台词/旁白：【旁白：重生第二天清晨，她正在用过去的资产，换取未来的生机】
关联角色：角色1（林沐）
关联场景：场景1（安全屋车库）
分镜图片生成提示词：特写：聚焦房产抵押文件上“林沐”的签名...

分镜2
小说原文：拉远：林沐穿着简单的运动服...
台词/旁白：【旁白：她像精密的机器...】
关联角色：角色1（林沐）
关联场景：场景1（安全屋车库）
分镜图片生成提示词：中景：从文件拉远至林沐上半身...
`;

const result = parseScriptResponse(mockContent);
console.log('Storyboards found:', result.storyboards.length);
result.storyboards.forEach(sb => console.log('Parsed SB:', sb.description.substring(0, 50)));
