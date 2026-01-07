
const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93';
const MODEL = 'volcengine/doubao-seedance-1-5-pro-251215';
const BASE_URL = 'https://api.360.cn/v1';

async function test() {
    console.log('--- Testing /images/generations with Video Model ---');
    try {
        const res = await fetch(`${BASE_URL}/images/generations`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                prompt: 'A car driving on a rainy night',
                size: '1024x1024' // Video models might ignore size or have their own
            })
        });
        console.log('Status:', res.status);
        const data = await res.json();
        console.log('Body:', JSON.stringify(data).substring(0, 500));
    } catch (e) {
        console.log('Failed:', e.message);
    }
}

test();
