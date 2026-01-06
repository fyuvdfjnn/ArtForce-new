import { NextRequest, NextResponse } from 'next/server'

const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93'
const MODEL = 'volcengine/doubao-seedance-1-5-pro-251215'
const API_URL = 'https://api.360.cn/v1/video/generations'

export async function POST(request: NextRequest) {
    try {
        const { prompt, imageUrl, cameraMove } = await request.json()

        if (!prompt || !imageUrl) {
            return NextResponse.json({ error: 'Prompt and imageUrl are required' }, { status: 400 })
        }

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`,
            },
            body: JSON.stringify({
                model: MODEL,
                prompt: prompt,
                image_url: imageUrl,
                parameters: {
                    camera_movement: cameraMove || 'Static'
                }
            }),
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
        // 兼容性处理：有些 API 返回任务 ID，有些直接返回 URL
        const videoUrl = data.data?.[0]?.url || data.url

        if (!videoUrl) {
            // 如果返回了任务 ID 也可以处理，但这里暂时简化
            return NextResponse.json({ error: 'No video URL returned. API might be asynchronous.' }, { status: 500 })
        }

        return NextResponse.json({ url: videoUrl })

    } catch (error) {
        console.error('Video generation error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        )
    }
}
