import { NextRequest, NextResponse } from 'next/server'

// Volcengine Ark 视频生成 API 配置
// 使用用户提供的 Fast 模型和新 Token
const API_KEY = process.env.VIDEO_API_KEY || 'f3937f93-a770-4151-b6fb-786eec389180'
const MODEL = process.env.VIDEO_MODEL || 'doubao-seedance-1-0-pro-fast-251015'
const BASE_URL = process.env.VIDEO_API_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v3'

export async function POST(request: NextRequest) {
    try {
        const { prompt, imageUrl, duration = 5 } = await request.json()

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
        }

        // 构建 Volcengine Ark API 请求格式
        // 按照用户提供的 Fast 模型参数要求，增加了 --resolution 1080p
        const content: any[] = [
            {
                type: "text",
                text: `${prompt} --resolution 1080p --duration ${duration} --camerafixed false --watermark true`
            }
        ]

        // 如果有图片，添加图片内容（图生视频）
        if (imageUrl) {
            content.push({
                type: "image_url",
                image_url: { url: imageUrl }
            })
        }

        const payload = {
            model: MODEL,
            content
        }

        console.log('Submitting video task to Volcengine Ark (Fast Mode):', JSON.stringify(payload, null, 2))

        const response = await fetch(`${BASE_URL}/contents/generations/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`,
            },
            body: JSON.stringify(payload),
        })

        if (!response.ok) {
            const errorText = await response.text()
            console.error('Video API error:', errorText)
            return NextResponse.json(
                { error: `API error: ${response.status} - ${errorText}` },
                { status: response.status }
            )
        }

        const data = await response.json()
        console.log('Video task response:', JSON.stringify(data, null, 2))

        // Volcengine Ark 返回格式: { id: "xxx", status: "pending", ... }
        const taskId = data.id || data.data?.id || data.task_id
        if (taskId) {
            return NextResponse.json({
                taskId,
                status: data.status || data.data?.status || 'pending'
            })
        }

        return NextResponse.json({ error: 'No Task ID returned', raw: data }, { status: 500 })

    } catch (error) {
        console.error('Video generation internal error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        )
    }
}

// 用于查询任务状态
export async function GET(request: NextRequest) {
    const taskId = request.nextUrl.searchParams.get('taskId')
    if (!taskId) return NextResponse.json({ error: 'taskId is required' }, { status: 400 })

    try {
        // Volcengine Ark 查询任务状态的端点
        const response = await fetch(`${BASE_URL}/contents/generations/tasks/${taskId}`, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        })

        if (!response.ok) {
            const errorText = await response.text()
            console.error('Query API error:', errorText)
            return NextResponse.json({ error: `Query failed: ${response.status} - ${errorText}` }, { status: response.status })
        }

        const data = await response.json()
        console.log('Task status response:', JSON.stringify(data, null, 2))

        // 返回完整原始数据，不再 data.data || data，避免丢失 top-level status
        return NextResponse.json(data)
    } catch (error) {
        console.error('Query fetch error:', error)
        return NextResponse.json({ error: 'Query failed' }, { status: 500 })
    }
}
