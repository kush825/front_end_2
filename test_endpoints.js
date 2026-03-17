const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjc2Mywicm9sZSI6ImRvY3RvciIsImNsaW5pY0lkIjo0MzIsImlhdCI6MTc3MzcyNjM1MCwiZXhwIjoxNzc0MzMxMTUwfQ.48CjrWy0caI6xbSl2fE6kHVdURIL3hXBnZwKcRAn8_M"; // Doctor token

async function testEndpoints() {
    const endpoints = ['/patients', '/doctor/patients', '/receptionist/patients'];
    for (const e of endpoints) {
        console.log(`Testing endpoint: ${e}`);
        try {
            const res = await fetch(`https://cmsback.sampaarsh.cloud${e}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            console.log(`Status: ${res.status}`);
            if (res.status === 200) {
                const data = await res.json();
                console.log(`Count: ${data.length}`);
            }
        } catch (err) {
            console.error(err);
        }
    }
}

testEndpoints();
