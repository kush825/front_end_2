async function testBooking() {
    try {
        const loginRes = await fetch('https://cmsback.sampaarsh.cloud/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'enrollment@darshan.ac.in', password: 'password123' })
        });
        const loginText = await loginRes.text();
        console.log("Login String:", loginText);
    } catch (e) {
        console.error(e);
    }
}
testBooking();
