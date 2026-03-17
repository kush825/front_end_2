const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEzMzMsInJvbGUiOiJyZWNlcHRpb25pc3QiLCJjbGluaWNJZCI6NDMyLCJpYXQiOjE3NzM3MjQ2MjMsImV4cCI6MTc3NDMyOTQyM30.s0ISNpLjHrcVS48Cb5pA8t6flef2rlyNQC4li6gS0aM";

async function testTransition() {
    console.log("Fetching today's queue...");
    const res = await fetch('https://cmsback.sampaarsh.cloud/queue?date=2026-03-17', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const queue = await res.json();
    console.log("Queue size:", queue.length);

    for (const q of queue) {
        console.log(`Trying to transition ID ${q.id} which is currently ${q.status}`);

        // if it's waiting, try to change to in-progress
        if (q.status === 'waiting') {
            const updateRes = await fetch(`https://cmsback.sampaarsh.cloud/queue/${q.id}`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: 'in-progress' })
            });
            const updateData = await updateRes.json();
            console.log(`Update to in-progress -> status ${updateRes.status}:`, updateData);
        } else if (q.status === 'in_progress') {
            const updateRes = await fetch(`https://cmsback.sampaarsh.cloud/queue/${q.id}`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: 'done' })
            });
            const updateData = await updateRes.json();
            console.log(`Update to done -> status ${updateRes.status}:`, updateData);
        }
    }
}

testTransition();
