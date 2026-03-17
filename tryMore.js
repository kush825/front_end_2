async function tryMore() {
    const urls = [
        'https://cmsback.sampaarsh.cloud/api',
        'https://cmsback.sampaarsh.cloud/docs',
        'https://cmsback.sampaarsh.cloud/api/docs',
        'https://cmsback.sampaarsh.cloud/swagger',
        'https://cmsback.sampaarsh.cloud/swagger-ui.html',
        'https://cmsback.sampaarsh.cloud/api-docs'
    ];
    for (const u of urls) {
        try {
            const r = await fetch(u);
            console.log(u, "->", r.status, r.headers.get('content-type'));
        } catch (e) { }
    }
}
tryMore();
