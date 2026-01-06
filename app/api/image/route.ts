import { NextRequest, NextResponse } from 'next/server'

const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93'
const MODEL = 'volcengine/doubao-seedream-4.5'
const API_URL = 'https://api.360.cn/v1/images/generations'

export async function POST(request: NextRequest) {
    try {
        const { prompt } = await request.json()

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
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
                size: '1024x1024',
                n: 1,
            }),
        })

        if (!response.ok) {
            const errorText = await response.text()
            console.error('Image API error:', errorText)
            return NextResponse.json(
                { error: `API error: ${response.status} - ${errorText}` },
                { status: response.status }
            )
        }

        const data = await response.json()
        const imageUrl = data.data?.[0]?.url

        if (!imageUrl) {
            return NextResponse.json({ error: 'No image URL returned' }, { status: 500 })
        }

        return NextResponse.json({ url: imageUrl })

    } catch (error) {
        console.error('Image generation error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        )
    }
}
