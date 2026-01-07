
const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93';
const MODEL = 'volcengine/doubao-seedance-1-5-pro-251215';
const BASE_URL = 'https://api.360.cn/v1';

async function test() {
    console.log('--- Testing POST /tasks/generations ---');
    try {
        const res = await fetch(`${BASE_URL}/tasks/generations`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                prompt: 'A serene landscape with flowing water and mountains in the background, cinematic lighting'
            })
        });
        console.log('Status:', res.status);
        const text = await res.text();
        console.log('Body:', text.substring(0, 1000));
    } catch (e) {
        console.log('Failed:', e.message);
    }
}

test();
