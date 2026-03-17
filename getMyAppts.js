async function getMyAppts() {
    try {
        const loginRes = await fetch('https://cmsback.sampaarsh.cloud/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'enrollment@darshan.ac.in', password: 'password123' })
        });
        const loginData = await loginRes.json();
        const token = loginData.token;

        const res = await fetch('https://cmsback.sampaarsh.cloud/appointments/my', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const appts = await res.json();
        console.log(JSON.stringify(appts[0], null, 2));
    } catch (e) {
        console.error(e);
    }
}
getMyAppts();
