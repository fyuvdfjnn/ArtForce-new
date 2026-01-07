
const API_KEY = 'fk3572054979.kA-FNiHJWtU2qu4ymylE6L4flCdH6pWw7de58a93';
const BASE_URL = 'https://api.360.cn/v1';
const TASK_ID = 'cgt-20260106163256-hf5lc^^volcengine/doubao-seedance-1-5-pro-251215^^1';

async function testQuery() {
    console.log('--- Testing Query ---');

    // Attempt 1: Standard URL
    const url1 = `${BASE_URL}/videos/generations/${TASK_ID}`;
    console.log('Querying:', url1);
    try {
        const res = await fetch(url1, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });
        console.log('Status:', res.status);
        const text = await res.text();
        console.log('Body:', text);
    } catch (e) {
        console.log('Failed:', e.message);
    }

    // Attempt 2: Another common pattern
    const url2 = `${BASE_URL}/videos/async_generations/${TASK_ID}`;
    console.log('\nQuerying:', url2);
    try {
        const res = await fetch(url2, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });
        console.log('Status:', res.status);
        const text = await res.text();
        console.log('Body:', text);
    } catch (e) {
        console.log('Failed:', e.message);
    }
}

testQuery();
