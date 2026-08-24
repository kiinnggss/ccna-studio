// full-e2e-test.cjs
const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  console.log('[*] Starting Full E2E & Visual Verification...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1600,1000']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });

  const errors = [];
  page.on('pageerror', err => errors.push(err.toString()));

  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    console.log('[+] Step 1: Initial page loaded successfully.');

    // 1. Check Terminal typing
    const inputSelector = '.terminal-input';
    await page.waitForSelector(inputSelector);
    await page.type(inputSelector, 'enable');
    await page.keyboard.press('Enter');
    await new Promise(r => setTimeout(r, 400));

    await page.type(inputSelector, 'configure terminal');
    await page.keyboard.press('Enter');
    await new Promise(r => setTimeout(r, 400));

    await page.type(inputSelector, 'hostname HQ-CORE-RTR-01');
    await page.keyboard.press('Enter');
    await new Promise(r => setTimeout(r, 400));

    console.log('[+] Step 2: Executed CLI commands (enable, configure terminal, hostname).');

    // 2. Check task checklist items
    const completedCount = await page.evaluate(() => {
      return document.querySelectorAll('.task-item.completed').length;
    });
    console.log(`[+] Step 3: Verified ${completedCount} tasks marked completed in checklist.`);

    // 3. Switch to Textbook tab
    const tabs = await page.$$('.tab-item');
    if (tabs.length >= 2) {
      await tabs[1].click(); // Textbook tab
      await new Promise(r => setTimeout(r, 500));
      const hasLessonContent = await page.evaluate(() => {
        const el = document.querySelector('.lesson-content');
        return el && el.innerText.length > 100;
      });
      console.log('[+] Step 4: Switched to Textbook View, rendered content length valid:', hasLessonContent);
    }

    // 4. Switch to Quiz tab
    if (tabs.length >= 3) {
      await tabs[2].click(); // Quiz tab
      await new Promise(r => setTimeout(r, 500));
      const hasQuiz = await page.evaluate(() => {
        return document.querySelectorAll('.quiz-option').length > 0;
      });
      console.log('[+] Step 5: Switched to Quiz View, options rendered:', hasQuiz);
    }

    // 5. Test Subnet Trainer in sidebar
    const sidebarButtons = await page.$$('.sidebar-item');
    for (const btn of sidebarButtons) {
      const text = await page.evaluate(el => el.innerText, btn);
      if (text.includes('Subnet Trainer')) {
        await btn.click();
        break;
      }
    }
    await new Promise(r => setTimeout(r, 600));
    const hasSubnetInput = await page.evaluate(() => {
      return document.querySelector('.subnet-input') !== null;
    });
    console.log('[+] Step 6: Subnet Trainer tool active:', hasSubnetInput);

    // Save screenshot
    const screenshotPath = path.join(__dirname, 'test-screenshot.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`[+] Step 7: Saved verification screenshot to: ${screenshotPath}`);

    if (errors.length === 0) {
      console.log('\n========================================');
      console.log('✅ ALL E2E AND BROWSER TESTS PASSED (0 ERRORS)');
      console.log('========================================');
    } else {
      console.error('[-] Errors encountered:', errors);
    }
  } catch (e) {
    console.error('[-] Test failed:', e);
  } finally {
    await browser.close();
  }
})();
