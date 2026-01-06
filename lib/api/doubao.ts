// Doubao AI Chat API Service

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system'
    content: string
}

export interface ChatResponse {
    message: string
    usage?: {
        prompt_tokens: number
        completion_tokens: number
        total_tokens: number
    }
    error?: string
}

/**
 * Send a message to the Doubao AI chat API
 */
export async function sendChatMessage(messages: ChatMessage[]): Promise<ChatResponse> {
    try {
        console.log('Sending messages to API:', messages)

        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ messages }),
        })

        console.log('API response status:', response.status)

        if (!response.ok) {
            let errorData
            try {
                errorData = await response.json()
            } catch (e) {
                const text = await response.text()
                console.error('API non-JSON error response:', text)
                errorData = { error: `API error (${response.status}): ${text}` }
            }
            console.error('API error response:', errorData)
            throw new Error(errorData.error || `Request failed: ${response.status}`)
        }

        const data = await response.json()
        console.log('API response data:', data)
        return data
    } catch (error) {
        console.error('Chat API error:', error)
        throw error
    }
}

/**
 * Build message history for API call
 */
export function buildMessageHistory(
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    systemPrompt?: string
): ChatMessage[] {
    const history: ChatMessage[] = []

    if (systemPrompt) {
        history.push({
            role: 'system',
            content: systemPrompt,
        })
    }

    messages.forEach((msg) => {
        history.push({
            role: msg.role,
            content: msg.content,
        })
    })

    return history
}
