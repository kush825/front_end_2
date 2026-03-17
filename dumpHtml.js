async function dumpHtml() {
    try {
        const res = await fetch('https://cmsback.sampaarsh.cloud/api-docs');
        console.log(await res.text());
    } catch (e) {
        console.error(e);
    }
}
dumpHtml();
