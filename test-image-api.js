
const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93';
const MODEL = 'volcengine/doubao-seedream-4.5';
const BASE_URL = 'https://api.360.cn/v1';

async function test() {
    console.log('--- Test 1: GET Model Info ---');
    try {
        const res = await fetch(`${BASE_URL}/models/${MODEL}`, {
            headers: { 'Authorization': `Bearer ${API_KEY}` } // or just the key if it's not Bearer
        });
        console.log('GET status:', res.status);
        const text = await res.text();
        console.log('GET body:', text.substring(0, 500));
    } catch (e) {
        console.log('GET failed:', e.message);
    }

    console.log('\n--- Test 2: POST Generation (Standard OpenAI path) ---');
    try {
        const res = await fetch(`${BASE_URL}/images/generations`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                prompt: 'A cute cat',
                size: '1024x1024',
                n: 1
            })
        });
        console.log('POST /images/generations status:', res.status);
        const text = await res.text();
        console.log('POST body:', text.substring(0, 500));
    } catch (e) {
        console.log('POST failed:', e.message);
    }
}

test();
