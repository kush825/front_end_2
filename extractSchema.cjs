const https = require('https');

https.get('https://cmsback.sampaarsh.cloud/api-docs/swagger-ui-init.js', (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
        try {
            // Find "var options =" or "let options ="
            const startStr = '"swaggerDoc": ';
            const startIndex = rawData.indexOf(startStr);
            if (startIndex !== -1) {
                // Find the next '"customOptions"'
                const endIndex = rawData.indexOf(',\n  "customOptions"', startIndex);
                if (endIndex !== -1) {
                    const jsonStr = rawData.substring(startIndex + startStr.length, endIndex);
                    const doc = JSON.parse(jsonStr);
                    const postAppt = doc.paths['/appointments']?.post;
                    const val = doc.paths['/appointments']?.post?.requestBody?.content['application/json']?.schema?.['$ref'];
                    if (val) {
                        const schemaName = val.split('/').pop();
                        console.log("Found POST schema:");
                        console.log(JSON.stringify(doc.components.schemas[schemaName], null, 2));
                    } else {
                        console.log("No request body ref found");
                        console.log(JSON.stringify(postAppt, null, 2));
                    }
                } else {
                    console.log("Could not find endIndex");
                }
            } else {
                console.log("Could not find startString");
            }
        } catch (e) {
            console.error(e.message);
        }
    });
});
