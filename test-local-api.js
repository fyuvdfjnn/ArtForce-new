
// Test local API
async function testLocalApi() {
    console.log('Testing local /api/video endpoint...');
    try {
        const res = await fetch('http://localhost:3000/api/video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: 'A cat sleeping on a sofa',
                imageUrl: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1000&q=80'
            })
        });
        console.log('Status:', res.status);
        const data = await res.json();
        console.log('Response:', JSON.stringify(data, null, 2));
    } catch (e) {
        console.log('Failed:', e.message);
    }
}

testLocalApi();
