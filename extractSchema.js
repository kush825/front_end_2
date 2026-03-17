async function extractSchema() {
    try {
        const res = await fetch('https://cmsback.sampaarsh.cloud/api-docs/swagger-ui-init.js');
        const text = await res.text();

        // swaggerDoc is attached to options
        const match = text.match(/let options = (\{.*?\});/s);
        if (match) {
            const optionsStr = match[1];
            const docMatch = text.match(/"swaggerDoc":\s*(\{.*\}\n  \})/s);
            if (docMatch) {
                const swaggerDoc = JSON.parse(docMatch[1]);
                const postSpec = swaggerDoc.paths['/appointments'].post;

                if (postSpec.requestBody) {
                    const schemaRef = postSpec.requestBody.content['application/json'].schema.$ref;
                    const schemaName = schemaRef.split('/').pop();
                    console.log("Found Schema Name:", schemaName);
                    console.log(JSON.stringify(swaggerDoc.components.schemas[schemaName], null, 2));
                } else {
                    console.log("No request body in post /appointments");
                }
            } else {
                console.log("Could not find swaggerDoc JSON block");
            }
        }
    } catch (e) {
        console.error("Error:", e);
    }
}
extractSchema();
