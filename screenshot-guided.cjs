// screenshot-guided.cjs
const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1600,1000']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });

  // Type some commands to show active terminal and topology
  const inputSelector = '.terminal-input';
  await page.waitForSelector(inputSelector);
  await page.type(inputSelector, 'enable');
  await page.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 300));
  await page.type(inputSelector, 'configure terminal');
  await page.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 300));
  await page.type(inputSelector, 'hostname HQ-CORE-RTR-01');
  await page.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 500));

  const screenshotPath = path.join(__dirname, 'guided-lab-screenshot.png');
  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`[+] Saved Guided Lab screenshot to: ${screenshotPath}`);

  await browser.close();
})();
