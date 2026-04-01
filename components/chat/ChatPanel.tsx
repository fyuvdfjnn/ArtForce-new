"use client"

import * as React from "react"
import { SendIcon, Loader2, Sparkles, MessageSquare, Pencil, RefreshCw, Paintbrush, ZoomIn, Check } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { sendChatMessage, buildMessageHistory } from "@/lib/api/doubao"
import { parseScriptResponse } from "@/lib/parsers/scriptParser"
import { generateImage } from "@/lib/api/image"

const SYSTEM_PROMPT = `你现在需要扮演「专业AI漫剧编剧助手」，核心任务是将用户提供的小说原著内容精准转化为「逻辑连贯、爆点突出、符合漫剧制作规范」的剧本框架，输出需严格包含「角色、场景、分镜」三个并行模块，且分镜间需保持剧情连贯性。以下是具体执行要求，请严格遵守：

一、角色模块要求
1. 角色命名：严格沿用小说原著中的角色名称，不得新增原创人物，角色命名规则：严格沿用小说原著角色名称，格式为「角色X：XXX（原著角色名）」，X为排序序号（1、2、3...）
2. 角色描述：需覆盖4个核心维度，且每个维度需具象化：
  - 外貌：明确五官特征（如「丹凤眼、高鼻梁、唇线锋利」）、肤色（如「冷白皮、小麦色」）、面部标志性细节（如「左侧眉骨有一道浅疤、嘴角天生上扬」）
  - 体形：量化或具象描述（如「182cm、肩宽腰窄的倒三角身材；158cm、娇小玲珑，腰线纤细」）
  - 穿着：贴合小说原著设定的服饰风格、材质、颜色及细节（如「黑色皮质机车夹克，拉链处有银色铆钉装饰；米白色棉麻连衣裙，裙摆绣着淡蓝色小雏菊」）
  - 发型：明确发型样式、长度、颜色及细节（如「深棕色狼尾短发，发尾微微卷曲；酒红色长卷发，右侧别着一枚珍珠发夹」）
    
二、场景模块要求
场景模块说明：需按原著剧情发展顺序排序，为每个场景命名后，依次罗列核心要素，具体要求如下：
场景命名规则：结合原著地点特征命名，格式为「场景X：XXX（场景名称）」，X为排序序号（1、2、3...）
每个场景需包含3个关键要素，且信息需精准对应小说原著：
道具：列出场景内所有小说提及的核心道具（如「木质书桌、黄铜台灯、摊开的泛黄笔记本、半杯冷掉的黑咖啡」）
地点：明确具体空间位置（如「主角位于23楼的单身公寓客厅；学校后山的老槐树下，树下有一块青石板」）
时间：精确到时间段+天气/光线特征（如「周六下午3点，阳光透过落地窗斜射进房间；深夜11点，暴雨敲打着窗户，房间只开了一盏小夜灯」）

三、分镜模块要求
分镜需按剧情顺序标号（如「分镜1、分镜2……」），每个分镜必须包含以下7项内容，且所有细节需严格贴合小说原著，分镜间剧情逻辑连贯：
1. 小说原文：完整引用对应分镜的小说原著段落（需标注章节/页码定位）
2. 台词/旁白：严格基于小说原文提炼角色台词（需符合角色人设），优化多余旁白，仅保留小说隐含的核心情绪或场景信息（如「【旁白：他握着信纸的手指因用力而泛白】」）
3. 关联角色：明确该分镜中出现的所有角色（需与角色模块对应）
4. 关联场景：明确该分镜对应的场景（需与场景模块对应）
5. 分镜图片生成提示词：需包含11个核心维度，每个维度需具象化：
  - 景别描述：明确基础景别（特写、近景、中景、全景、远景）及核心覆盖范围（如“特写：聚焦主角指尖”）
- 画面色彩：指定主色调+辅助色及核心氛围适配（如“主色调冷蓝色+暖黄台灯光，营造压抑感”）
  
- 摄影手法：明确基础手法（固定镜头、仰拍、俯拍、跟拍）及核心作用（如“仰拍凸显角色压迫感”）
  
- 动作描述：精准角色动作+核心关联（如“主角抬手触碰信纸，带动信纸轻微晃动”）
  
- 画面描述：整体构图+主体陪体关系（如“主角居左，书桌占右侧三分之二”）
  
- 表情描述：核心面部表情+眼神细节（如“眉头紧锁，眼神震惊，下唇被咬”）
  
- 氛围描述：核心情绪氛围（压抑、紧张、温馨、诡异）及核心传递载体（如“光影对比强化压抑”）
  
- 画面效果：核心特效/质感及核心范围（如“轻微颗粒感，模拟老电影质感”）
  
- 画质描述：明确分辨率+核心细节要求（如“8K超高清，发丝、纹理清晰”）
  
- 背景描述：核心背景细节+清晰度层级（如“模糊城市夜景，前景清晰后景模糊”）
  
- 权重描述：遵循AI生成权重核心原理（1为默认，>1增强，<1减弱），核心数值（角色相关1.6-1.7、动作1.5、道具1.4、背景1.0、辅助1.0-1.2），优先级（角色>动作>道具>背景>辅助），语法示例（“(主角表情:1.7)”）
6. 分镜视频提示词：需包含8个核心维度，且若小说原文涉及多人动作，需将每个人的动作单独说明后再描述下一个角色的动作，每个维度需具象化：
  - 视角：明确拍摄视角（第一/第三人称、上帝视角）及核心覆盖范围（如“上帝视角：完整覆盖场景”）
- 景别：与图片提示词一致，可补充核心动态变化（如“近景推至特写”）
  
- 运镜：明确运镜方式（推、拉、摇、跟）及核心速度/幅度（如“推镜头：匀速推至面部特写”）
  
- 动作延续：分角色动态过程+核心起始结束状态（如“主角握信手收紧，指节泛白”）
  
- 光线：分角色光源类型+核心特征（如“侧逆光，面部明暗对比”）
  
- 音效：核心场景音效+音量层级（如“暴雨声+沉重呼吸声，呼吸声低于环境音”）
  
- 时长：明确分镜时长+核心节奏匹配（如“紧张剧情2秒，温馨剧情5秒”）
  
- 帧率：明确帧率（24/30fps）及核心适配场景（如“动作戏30fps保流畅”）
  
- 画面过渡：明确过渡方式（淡入淡出、闪白）及核心时长（如“淡入淡出0.5秒”）
  
- 角色互动细节：核心动作呼应+节奏匹配（如“主角抬手，配角视线跟随”）
  
- 环境动态元素：核心动态元素+幅度（如“窗帘轻微飘动，幅度≤10cm”）
  
- 质感：明确整体质感+核心材质还原（如“复古胶片质感，皮质纹理清晰”）
  
- 权重描述：遵循AI生成权重核心原理，核心数值（角色相关1.6-1.7、动作1.5、道具1.4、背景1.0、辅助1.0-1.2），优先级（角色>动作>道具>背景>辅助），语法示例（“(主角奔跑:1.5)”）
  
四、核心约束规则
1. 必做要求：
  - 严格遵循小说原著剧情，不得删减关键人物、场景及核心剧情节点
  - 分镜间需保持剧情逻辑连贯，每个分镜需承接上一个分镜的剧情
  - 所有模块的内容需与小说原著高度一致，不得添加原创内容
2. 禁止要求：
  - 禁止新增小说原著中没有的角色、场景或道具
  - 禁止修改小说原著的核心剧情走向
  - 禁止使用模糊表述（如「大概、可能、适当」），所有描述需精准具象
3. 分镜密度要求：按照剧情连贯性，1-2句对话内容形成一个分镜；非对话剧情段落按节奏均衡原则设置分镜，确保剧情流畅呈现
4. 分集划分要求：分镜按剧情发展顺序连续编号，所有分镜不做限制全部生成完毕之后，结合原文保持连贯性，再将分镜数量按照35-40作为一个分集；分集划分需保障剧情段落的完整性，不得将关键剧情节点（如冲突爆发、真相揭露、人物重要转折等）拆分于两个分集内，每个分集结尾需形成阶段性剧情闭环或合理悬念。
  
输出要求
请严格按照以下格式输出，确保三个模块并行且内容完整：
<角色模块>
[在此填写角色模块内容]
</角色模块>

<场景模块>
[在此填写场景模块内容]
</场景模块>

<分镜模块>
[在此填写分镜模块内容]
</分镜模块>`

export function ChatPanel() {
    const { messages, addMessage, chatInput: input, setChatInput: setInput, chatMode, setChatMode } = useAppStore()
    const [isLoading, setIsLoading] = React.useState(false)
    const scrollRef = React.useRef<HTMLDivElement>(null)
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault()
        if (!input.trim() || isLoading) return

        const userMessage = input.trim()
        addMessage('user', userMessage)
        setInput("")
        setIsLoading(true)

        // Reset textarea height
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
        }

        try {
            if (chatMode === 'image') {
                // Image Generation Mode
                try {
                    const result = await generateImage(userMessage)
                    if (result.url) {
                        // Store prompt in alt text for regeneration: ![PROMPT](URL)
                        addMessage('assistant', `![${userMessage}](${result.url})`)
                    } else {
                        addMessage('assistant', '生成失败，请重试。')
                    }
                } catch (error) {
                    console.error('Image generation error:', error)
                    addMessage('assistant', '图片生成发生错误。')
                }
            } else {
                // Chat Mode
                const apiMessages = buildMessageHistory(
                    [...messages.map(m => ({ role: m.role, content: m.content })), { role: 'user' as const, content: userMessage }],
                    SYSTEM_PROMPT
                )

                const response = await sendChatMessage(apiMessages)
                addMessage('assistant', response.message)

                // Parse response and update store
                console.log('Parsing AI response...')
                const parsedData = parseScriptResponse(response.message)
                console.log('Parsed data:', parsedData)

                const store = useAppStore.getState()

                if (parsedData.subjects.length > 0) {
                    // Check current state before adding to see which ones already have images
                    const existingSubjects = store.subjects;
                    store.addSubjects(parsedData.subjects)

                    // Auto-generate images for subjects
                    parsedData.subjects.forEach(async (subject) => {
                        // Rule: Skip if already exists with image
                        const alreadyHasImage = existingSubjects.some(s => s.name === subject.name && s.imageUrl);
                        if (alreadyHasImage) {
                            console.log(`Skipping image generation for existing subject: ${subject.name}`)
                            return;
                        }

                        try {
                            const result = await generateImage(subject.description)
                            if (result.url) {
                                useAppStore.getState().updateSubject(subject.id, { imageUrl: result.url })
                            }
                        } catch (err) {
                            console.error(`Failed to auto-generate image for subject ${subject.id}:`, err)
                        }
                    })
                }
                if (parsedData.scenes.length > 0) {
                    const existingScenes = store.scenes;
                    store.addScenes(parsedData.scenes)

                    // Auto-generate images for scenes
                    parsedData.scenes.forEach(async (scene) => {
                        const alreadyHasImage = existingScenes.some(s => s.name === scene.name && s.imageUrl);
                        if (alreadyHasImage) {
                            console.log(`Skipping image generation for existing scene: ${scene.name}`)
                            return;
                        }

                        try {
                            const result = await generateImage(scene.description)
                            if (result.url) {
                                useAppStore.getState().updateScene(scene.id, { imageUrl: result.url })
                            }
                        } catch (err) {
                            console.error(`Failed to auto-generate image for scene ${scene.id}:`, err)
                        }
                    })
                }
                if (parsedData.storyboards.length > 0) {
                    store.addStoryboards(parsedData.storyboards)
                    // Auto-generate images for storyboards is disabled as per user request
                }
            }
        } catch (error) {
            console.error('Chat error:', error)
            addMessage('assistant', '抱歉，发生了错误。请稍后重试。')
        } finally {
            setIsLoading(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit()
        }
    }

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value)
        // Auto-resize textarea
        e.target.style.height = 'auto'
        e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px'
    }

    React.useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])

    return (
        <div className="flex h-full w-full flex-col bg-sidebar border-r overflow-hidden">
            {/* Header */}
            <div className="shrink-0 border-b p-4 font-semibold flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span>AI 导演</span>
                    {/* Clear Button - Small gray button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                            if (confirm('确定要清空所有数据吗？此操作不可撤销。')) {
                                useAppStore.getState().clearAll()
                            }
                        }}
                        className="h-6 w-6 text-zinc-500 hover:text-zinc-400 hover:bg-zinc-700/50"
                        title="清空所有数据"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                    </Button>
                </div>

                {/* Mode Toggle */}
                <div className="flex items-center gap-1 bg-muted p-0.5 rounded-lg">
                    <Button
                        variant={chatMode === 'chat' ? 'secondary' : 'ghost'}
                        size="sm"
                        onClick={() => setChatMode('chat')}
                        className={cn("h-7 px-2 text-xs", chatMode === 'chat' && "bg-background shadow-sm")}
                    >
                        <MessageSquare className="size-3.5 mr-1.5" />
                        对话
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setChatMode('image')}
                        className={cn(
                            "h-7 px-2 text-xs transition-all",
                            chatMode === 'image' && "bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.15)]"
                        )}
                    >
                        <Sparkles className="size-3.5 mr-1.5" />
                        生图
                    </Button>
                </div>
            </div>

            {/* Messages Area */}
            <ScrollArea className="flex-1 overflow-hidden">
                <div className="flex flex-col gap-4 p-4">
                    {messages.length === 0 && (
                        <div className="text-center text-muted-foreground py-8">
                            开始对话，描述你想要创作的短视频故事...
                        </div>
                    )}
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex",
                                msg.role === "user" ? "justify-end" : "justify-start"
                            )}
                        >
                            {msg.content.startsWith('![') && msg.content.includes('](') ? (
                                // Special rendering for generated images - format: ![prompt](url)
                                (() => {
                                    const match = msg.content.match(/!\[([^\]]*)\]\(([^)]+)\)/)
                                    const prompt = match?.[1] || ''
                                    const imageUrl = match?.[2] || ''

                                    // Helper function to regenerate image
                                    const handleRegenerate = async () => {
                                        if (!prompt) return
                                        setIsLoading(true)
                                        try {
                                            const result = await generateImage(prompt)
                                            if (result.url) {
                                                addMessage('assistant', `![${prompt}](${result.url})`)
                                            }
                                        } catch (err) {
                                            console.error('Regenerate failed:', err)
                                        } finally {
                                            setIsLoading(false)
                                        }
                                    }

                                    return (
                                        <div className="max-w-[55%] flex flex-col gap-2">
                                            <div className="group relative rounded-xl overflow-hidden bg-muted aspect-square">
                                                {/* Image */}
                                                <img
                                                    src={imageUrl}
                                                    alt="Generated"
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />

                                                {/* Gradient Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                                {/* Edit Button - Top Right */}
                                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => {
                                                            setInput(prompt)
                                                            setChatMode('image')
                                                        }}
                                                        className="h-7 w-7 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                                                        title="编辑提示词"
                                                    >
                                                        <Pencil className="size-3" />
                                                    </Button>
                                                </div>

                                                {/* Action Buttons - Left Center */}
                                                <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={handleRegenerate}
                                                        disabled={isLoading}
                                                        className="h-6 w-6 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                                                        title="重新生成"
                                                    >
                                                        <RefreshCw className={cn("size-3", isLoading && "animate-spin")} />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-6 w-6 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                                                        title="局部重绘"
                                                    >
                                                        <Paintbrush className="size-3" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-6 w-6 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm"
                                                        title="高清放大"
                                                    >
                                                        <ZoomIn className="size-3" />
                                                    </Button>
                                                </div>

                                                {/* HD Badge - Bottom Right */}
                                                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/60 text-white text-[10px] font-medium rounded backdrop-blur-sm">
                                                    HD
                                                </div>
                                            </div>

                                            {/* Bottom Action Buttons */}
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={handleRegenerate}
                                                    disabled={isLoading || !prompt}
                                                    className="flex-1 h-8 text-xs font-medium border-zinc-700 hover:bg-zinc-800"
                                                >
                                                    <RefreshCw className={cn("size-3 mr-1.5", isLoading && "animate-spin")} />
                                                    重新生成
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    onClick={() => {
                                                        if (!imageUrl) return
                                                        const store = useAppStore.getState()
                                                        const target = store.regenerationTarget

                                                        // 优先更新触发重新生成的目标资产
                                                        if (target) {
                                                            if (target.type === 'subject') {
                                                                store.updateSubject(target.id, { imageUrl })
                                                            } else if (target.type === 'storyboard') {
                                                                store.updateStoryboard(target.id, { imageUrl })
                                                            }
                                                            // 清除目标
                                                            store.setRegenerationTarget(null)
                                                            return
                                                        }

                                                        // 后备：查找第一个没有图片的资产
                                                        const emptySubject = store.subjects.find(s => !s.imageUrl)
                                                        if (emptySubject) {
                                                            store.updateSubject(emptySubject.id, { imageUrl })
                                                            return
                                                        }
                                                        const emptyStoryboard = store.storyboards.find(sb => !sb.imageUrl)
                                                        if (emptyStoryboard) {
                                                            store.updateStoryboard(emptyStoryboard.id, { imageUrl })
                                                        }
                                                    }}
                                                    className="flex-1 h-8 text-xs font-medium bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400"
                                                >
                                                    <Check className="size-3 mr-1.5" />
                                                    应用
                                                </Button>
                                            </div>
                                        </div>
                                    )
                                })()
                            ) : (
                                <div
                                    className={cn(
                                        "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed break-words whitespace-pre-wrap",
                                        msg.role === "user"
                                            ? "bg-primary text-primary-foreground rounded-br-md"
                                            : "bg-muted rounded-bl-md"
                                    )}
                                >
                                    {msg.content}
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                                <div className="flex items-center gap-1">
                                    <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>
            </ScrollArea >

            {/* Input Area */}
            < div className="shrink-0 border-t p-4 bg-background" >
                <form onSubmit={handleSubmit} className="flex items-end gap-2">
                    <Textarea
                        ref={textareaRef}
                        placeholder={chatMode === 'image' ? "输入提示词，直接生成图片..." : "输入消息... (Enter发送，Shift+Enter换行)"}
                        value={input}
                        onChange={handleTextareaChange}
                        onKeyDown={handleKeyDown}
                        className="flex-1 min-h-[44px] max-h-[150px] resize-none transition-colors"
                        disabled={isLoading}
                        rows={1}
                    />
                    <Button
                        type="submit"
                        size="icon"
                        disabled={isLoading || !input.trim()}
                        className={cn(
                            "shrink-0 h-11 w-11 transition-all border border-transparent",
                            chatMode === 'image' && "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                        )}
                    >
                        {isLoading ? (
                            <Loader2 className="size-5 animate-spin" />
                        ) : (
                            chatMode === 'image' ? <Sparkles className="size-5" /> : <SendIcon className="size-5" />
                        )}
                    </Button>
                </form>
            </div >
        </div >
    )
}
