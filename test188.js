const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEzMzMsInJvbGUiOiJyZWNlcHRpb25pc3QiLCJjbGluaWNJZCI6NDMyLCJpYXQiOjE3NzM3MjQ2MjMsImV4cCI6MTc3NDMyOTQyM30.s0ISNpLjHrcVS48Cb5pA8t6flef2rlyNQC4li6gS0aM";

async function get188() {
    console.log("Fetching queue 188...");
    const res = await fetch('https://cmsback.sampaarsh.cloud/queue/188', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    const data = await res.json();
    console.log("GET 188 response:", res.status, data);
}

get188();
