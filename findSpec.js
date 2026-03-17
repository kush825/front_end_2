async function findSpec() {
    try {
        const res = await fetch('https://cmsback.sampaarsh.cloud/api-docs');
        const html = await res.text();
        // Look for url: "..." or swaggerUrl: "..."
        const match = html.match(/url:\s*["']([^"']+)["']/i);
        if (match) {
            console.log("Spec URL:", match[1]);
            let specUrl = match[1];
            if (specUrl.startsWith('/')) {
                specUrl = 'https://cmsback.sampaarsh.cloud' + specUrl;
            }
            const specRes = await fetch(specUrl);
            const spec = await specRes.json();

            const postAppt = spec.paths['/appointments']?.post;
            if (postAppt) {
                console.log("POST /appointments spec:");
                const schemaRef = postAppt.requestBody.content['application/json'].schema.$ref;
                const schemaName = schemaRef.split('/').pop();
                console.log(JSON.stringify(spec.components.schemas[schemaName], null, 2));
            } else {
                console.log("POST /appointments not found in spec");
            }
        }
    } catch (e) {
        console.error(e);
    }
}
findSpec();
