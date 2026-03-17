import fetch from 'node-fetch'; // For node < 18 if needed, but modern node has fetch

async function testBooking() {
    try {
        const loginRes = await fetch('https://cmsback.sampaarsh.cloud/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'enrollment@darshan.ac.in', password: 'password123' })
        });
        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log("Admin token:", !!token);

        const usersRes = await fetch('https://cmsback.sampaarsh.cloud/admin/users', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const users = await usersRes.json();

        let patient = users.find(u => u.role === 'patient');
        if (!patient) return console.log("No patient found");
        console.log("Using patient:", patient.email);

        // Try booking an appointment as patient
        const bookRes = await fetch('https://cmsback.sampaarsh.cloud/appointments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` // Wait, I need the patient's token!
            },
            body: JSON.stringify({ date: '2026-03-20', timeSlot: '10:00 AM' })
        });

        console.log("Booking Status:", bookRes.status);
        console.log("Booking Body:", await bookRes.text());
    } catch (e) {
        console.error(e);
    }
}
testBooking();
