const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(body || '{}') }));
        });
        req.on('error', reject);
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function test() {
    console.log('Testing Backend API...');

    // 1. Test Register
    console.log('\n1. Testing Registration...');
    const registerRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/register',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
    });
    console.log('Status:', registerRes.statusCode);
    console.log('Body:', registerRes.body);

    // 2. Test Login
    console.log('\n2. Testing Login...');
    const loginRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, {
        email: 'test@example.com',
        password: 'password123'
    });
    console.log('Status:', loginRes.statusCode);
    console.log('Body:', loginRes.body);

    // 3. Test Invalid Login
    console.log('\n3. Testing Invalid Login...');
    const invalidLoginRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, {
        email: 'test@example.com',
        password: 'wrongpassword'
    });
    console.log('Status:', invalidLoginRes.statusCode);
    console.log('Body:', invalidLoginRes.body);
}

// Wait for server to start
setTimeout(test, 2000);
