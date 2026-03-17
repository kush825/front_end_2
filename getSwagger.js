async function getSwagger() {
    const urls = [
        'https://cmsback.sampaarsh.cloud/api-docs-json',
        'https://cmsback.sampaarsh.cloud/swagger.json',
        'https://cmsback.sampaarsh.cloud/openapi.json',
        'https://cmsback.sampaarsh.cloud/v3/api-docs',
        'https://cmsback.sampaarsh.cloud/api-yaml'
    ];
    for (const u of urls) {
        try {
            const res = await fetch(u);
            if (res.ok) {
                console.log(`Found spec at ${u}`);
                console.log((await res.text()).substring(0, 500));
                return;
            }
        } catch (e) { }
    }
    console.log("Not found");
}
getSwagger();
