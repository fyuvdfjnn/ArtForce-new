// using native fetch

async function test() {
    try {
        const response = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                messages: [{ role: 'user', content: 'test' }]
            })
        })

        console.log('Status:', response.status)
        const text = await response.text()
        console.log('Body:', text)
    } catch (e) {
        console.error('Error:', e)
    }
}

test()
