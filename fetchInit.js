async function fetchInit() {
    try {
        const res = await fetch('https://cmsback.sampaarsh.cloud/api-docs/swagger-ui-init.js');
        const text = await res.text();

        // The init file usually has `let options = { "swaggerDoc": { ... } }`
        // We can just dump a substring or try to match the appointments path
        const match = text.match(/"\/appointments"\s*:\s*\{([^}]|\n|})*?\}/g);
        if (match) {
            console.log("Appointments Path Info found:");
            console.log(match[0].substring(0, 1000));

            // let's grab the schemas too
            const schemaMatch = text.match(/"CreateAppointmentDto"\s*:\s*\{.*?\}/);
            if (schemaMatch) {
                console.log("\nSchema:");
                console.log(schemaMatch[0]);
            }
        } else {
            console.log("Not found in init.js", text.substring(0, 200));
        }
    } catch (e) {
        console.error(e);
    }
}
fetchInit();
