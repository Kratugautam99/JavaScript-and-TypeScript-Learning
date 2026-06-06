// Single File HTML, CSS and JS from Site Extractor that can be pasted in Console of Inspect Section to Copy the Site Contents. 
// [Ctrl+Shift+I => Chromium Browsers Shortcut to Open Inspect Tab]
// If a site uses it's own assets like any multimedia and it is not externally deployed then it will not be displayed.
// But a Great Web Developer can get the multimedia alternatives or find the original easily.

(function() {
    // Helper: download a text file
    function download(filename, text) {
        const blob = new Blob([text], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 1. Get current HTML (post-DOM modifications)
    const htmlContent = document.documentElement.outerHTML;
    download('index.html', htmlContent);

    // 2. Get all CSS from <style> and linked stylesheets
    let cssContent = '';
    for (let sheet of document.styleSheets) {
        try {
            for (let rule of sheet.cssRules) {
                cssContent += rule.cssText + '\n';
            }
        } catch (e) {
            // Ignore cross-origin stylesheets
        }
    }
    if (cssContent.trim()) {
        download('style.css', cssContent);
    }

    // 3. Get all inline and external JS
    let jsContent = '';
    document.querySelectorAll('script').forEach(script => {
        if (script.src) {
            jsContent += `// External: ${script.src}\n`;
        } else {
            jsContent += script.textContent + '\n';
        }
    });
    if (jsContent.trim()) {
        download('script.js', jsContent);
    }

    console.log("✅ Export complete: index.html, style.css, script.js downloaded.");
})();
