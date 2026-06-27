const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch({ executablePath: '/chromium-1228/chrome-linux/chrome' });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
  });
  const page = await context.newPage();
  await page.goto('http://localhost:5173/medicos', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const special = await page.$('text=Cardiologia');
  if (special) await special.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/medicos-mobile.png', fullPage: false });
  await browser.close();
})();
