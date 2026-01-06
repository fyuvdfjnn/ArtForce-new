import { NextRequest, NextResponse } from 'next/server'

// Doubao API Configuration
const DOUBAO_API_URL = process.env.DOUBAO_API_URL || 'https://ark.cn-beijing.volces.com/api/v3/chat/completions'
const DOUBAO_API_KEY = process.env.DOUBAO_API_KEY || 'f3937f93-a770-4151-b6fb-786eec389180'
const DOUBAO_MODEL = process.env.DOUBAO_MODEL || 'doubao-seed-1-6-250615'

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system'
    content: string | Array<{ type: string; text?: string; image_url?: { url: string } }>
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { messages } = body as { messages: ChatMessage[] }

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json(
                { error: 'Messages array is required' },
                { status: 400 }
            )
        }

        // Call Doubao API
        const response = await fetch(DOUBAO_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DOUBAO_API_KEY}`,
            },
            body: JSON.stringify({
                model: DOUBAO_MODEL,
                messages: messages,
            }),
        })

        if (!response.ok) {
            const errorText = await response.text()
            console.error('Doubao API error:', errorText)
            return NextResponse.json(
                { error: `API error: ${response.status}` },
                { status: response.status }
            )
        }

        const data = await response.json()

        // Extract assistant message from response
        const assistantMessage = data.choices?.[0]?.message?.content || 'No response received'

        return NextResponse.json({
            message: assistantMessage,
            usage: data.usage,
        })

    } catch (error) {
        console.error('Chat API error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        )
    }
}
