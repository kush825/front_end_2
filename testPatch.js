const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEzMzMsInJvbGUiOiJyZWNlcHRpb25pc3QiLCJjbGluaWNJZCI6NDMyLCJpYXQiOjE3NzM3MjQ2MjMsImV4cCI6MTc3NDMyOTQyM30.s0ISNpLjHrcVS48Cb5pA8t6flef2rlyNQC4li6gS0aM";

async function test(id, status) {
    console.log(`Testing transition to: ${status} for ID: ${id}`);
    try {
        const res = await fetch(`https://cmsback.sampaarsh.cloud/queue/${id}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });
        const data = await res.json();
        console.log(`Status: ${res.status}`, data);
    } catch (e) {
        console.error(e);
    }
}

async function run() {
    // Check queue for today to get a valid ID
    const res = await fetch('https://cmsback.sampaarsh.cloud/queue?date=2026-03-17', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const queue = await res.json();
    console.log("Current queue length:", queue.length);
    if (queue.length > 0) {
        const id = queue[0].id;
        console.log("Current item status:", queue[0].status);
        await test(id, "in_progress");
        await test(id, "in-progress");
        await test(id, "inprogress");
    } else {
        console.log("No items in queue for today. Trying ID 314 from the example.");
        await test(314, "in_progress");
        await test(314, "in-progress");
    }
}

run();
