export interface ImageGenerationResponse {
    url?: string
    error?: string
}

/**
 * Generate an image using the local API route
 */
export async function generateImage(prompt: string): Promise<ImageGenerationResponse> {
    try {
        const response = await fetch('/api/image', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt }),
        })

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            throw new Error(errorData.error || `Request failed: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error('Image generation error:', error)
        return { error: error instanceof Error ? error.message : 'Unknown error' }
    }
}
