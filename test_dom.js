const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('index.html', 'utf8');
const scriptCode = fs.readFileSync('script.js', 'utf8');

const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    beforeParse(window) {
        // mock scroll
        window.scroll = () => {};
        window.addEventListener = window.addEventListener || function(){};
    }
});

try {
    const scriptEl = dom.window.document.createElement('script');
    scriptEl.textContent = scriptCode;
    dom.window.document.body.appendChild(scriptEl);

    dom.window.document.dispatchEvent(new dom.window.Event("DOMContentLoaded"));
    
    console.log("No exception during DOMContentLoaded.");

    const btns = dom.window.document.querySelectorAll('.trigger-call-back');
    console.log("Found .trigger-call-back buttons:", btns.length);
    
    if (btns.length > 0) {
        const btn = btns[0];
        console.log("Clicking first button...");
        btn.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, cancelable: true }));
        
        const modal = dom.window.document.getElementById('callbackModal');
        console.log("Modal is active after click:", modal.classList.contains('active'));
    }
    
    // Also try checking any JS error globally
    dom.window.onerror = function(msg) {
        console.log("-- WINDOW ERROR:", msg);
    }
} catch (e) {
    console.error("Exception thrown:", e);
}
