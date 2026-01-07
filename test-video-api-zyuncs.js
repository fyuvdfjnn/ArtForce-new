
const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93';
const MODEL = 'volcengine/doubao-seedance-1-5-pro-251215';
const BASE_URL = 'http://llm.api.zyuncs.com/v1';

async function test() {
    console.log('--- Testing POST llm.api.zyuncs.com/v1/video/generations ---');
    try {
        const res = await fetch(`${BASE_URL}/video/generations`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                prompt: 'A car driving on a rainy night',
                image_url: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1000&q=80' // Optional image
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
