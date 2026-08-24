// test-browser.cjs
const puppeteer = require('puppeteer');

(async () => {
  console.log('[*] Launching headless browser to test http://localhost:5173 ...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  
  const consoleMessages = [];
  const pageErrors = [];

  page.on('console', msg => {
    consoleMessages.push({ type: msg.type(), text: msg.text() });
    console.log(`[BROWSER CONSOLE ${msg.type().toUpperCase()}]:`, msg.text());
  });

  page.on('pageerror', err => {
    pageErrors.push(err.toString());
    console.error('[BROWSER PAGE ERROR]:', err);
  });

  try {
    const response = await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 15000 });
    console.log('[*] HTTP Status:', response.status());

    await new Promise(r => setTimeout(r, 2000));

    const title = await page.title();
    console.log('[*] Page Title:', title);

    const rootHtml = await page.evaluate(() => {
      const root = document.getElementById('root');
      return root ? root.innerHTML.substring(0, 500) : 'NO #root ELEMENT FOUND';
    });
    console.log('[*] #root DOM preview:', rootHtml);

    if (pageErrors.length > 0) {
      console.error('[-] Found runtime page errors:', pageErrors);
    } else {
      console.log('[+] No runtime page errors detected!');
    }
  } catch (e) {
    console.error('[-] Test failed:', e.message);
  } finally {
    await browser.close();
  }
})();
