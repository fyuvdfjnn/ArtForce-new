
async function testLocal() {
    console.log('--- Testing local /api/image ---');
    try {
        const res = await fetch('http://localhost:3000/api/image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'A futuristic city' })
        });
        console.log('Status:', res.status);
        const data = await res.json();
        console.log('Response:', JSON.stringify(data, null, 2));
    } catch (e) {
        console.log('Local test failed:', e.message);
    }
}

testLocal();
