
const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93';
const MODEL = 'volcengine/doubao-seedance-1-5-pro-251215';
const BASE_URL = 'https://api.360.cn/v1';

async function test() {
    console.log('--- Testing /videos/async_generations ---');
    const payload = {
        model: MODEL,
        content: [
            {
                type: "text",
                text: "A cat sleeping on a sofa"
            }
        ],
        duration: 4,
        extra_body: {
            type: "text2video",
            resolution: "720p",
            movement_amplitude: "auto"
        }
    };

    try {
        console.log('Sending request with Bearer...');
        const res = await fetch(`${BASE_URL}/videos/async_generations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify(payload)
        });
        console.log('Status:', res.status);
        const text = await res.text();
        console.log('Body:', text);

        console.log('\n--- Trying without Bearer prefix ---');
        const res2 = await fetch(`${BASE_URL}/videos/async_generations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': API_KEY
            },
            body: JSON.stringify(payload)
        });
        console.log('Status:', res2.status);
        const text2 = await res2.text();
        console.log('Body:', text2);

    } catch (e) {
        console.log('Failed:', e.message);
    }
}

test();
