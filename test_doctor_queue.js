const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjc2Mywicm9sZSI6ImRvY3RvciIsImNsaW5pY0lkIjo0MzIsImlhdCI6MTc3MzcyNjM1MCwiZXhwIjoxNzc0MzMxMTUwfQ.48CjrWy0caI6xbSl2fE6kHVdURIL3hXBnZwKcRAn8_M"; // Doctor token

async function testDoctorQueue() {
    const dates = ['2026-03-17', '2026-03-18'];
    for (const d of dates) {
        console.log(`Fetching doctor queue for date: ${d}`);
        try {
            const res = await fetch(`https://cmsback.sampaarsh.cloud/doctor/queue?date=${d}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            console.log(`Status: ${res.status}, Count: ${data.length}`);
        } catch (e) {
            console.error(e);
        }
    }
}

testDoctorQueue();
