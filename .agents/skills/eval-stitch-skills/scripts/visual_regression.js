const puppeteer = require('puppeteer');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function getDimensions(imagePath) {
  const output = execSync(`identify -format "%wx%h" "${imagePath}"`).toString().trim();
  const [width, height] = output.split('x').map(Number);
  return { width, height };
}

function padImage(imagePath, targetWidth, targetHeight) {
  execSync(`convert "${imagePath}" -background white -extent ${targetWidth}x${targetHeight} "${imagePath}"`);
}

async function run() {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure()?.errorText || 'Unknown error'));

  const tests = [
    { name: 'home', live: 'http://localhost:5174/', extracted: 'file://' + path.resolve('stitch-mcp/.stitch/stitch-mcp-home.html') },
    { name: 'tracker', live: 'http://localhost:5174/tracker', extracted: 'file://' + path.resolve('stitch-mcp/.stitch/stitch-mcp-tracker.html') },
    { name: 'detail', live: 'http://localhost:5174/detail', extracted: 'file://' + path.resolve('stitch-mcp/.stitch/stitch-mcp-resortdetail.html') }
  ];

  const screenshotDir = path.resolve('stitch-mcp/.stitch/screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  for (const test of tests) {
    console.log(`Processing ${test.name}...`);
    
    // Live
    await page.goto(test.live, { waitUntil: 'networkidle0' });
    const livePath = path.join(screenshotDir, `live-${test.name}.png`);
    await page.screenshot({ path: livePath, fullPage: true });
    console.log(`  Live screenshot saved to ${livePath}`);

    // Extracted
    await page.goto(test.extracted, { waitUntil: 'networkidle0' });
    const extractedPath = path.join(screenshotDir, `extracted-${test.name}.png`);
    await page.screenshot({ path: extractedPath, fullPage: true });
    console.log(`  Extracted screenshot saved to ${extractedPath}`);

    // Pad if dimensions differ
    const liveDim = getDimensions(livePath);
    const extDim = getDimensions(extractedPath);

    const maxWidth = Math.max(liveDim.width, extDim.width);
    const maxHeight = Math.max(liveDim.height, extDim.height);

    if (liveDim.width !== maxWidth || liveDim.height !== maxHeight) {
      console.log(`  Padding live image to ${maxWidth}x${maxHeight}`);
      padImage(livePath, maxWidth, maxHeight);
    }
    if (extDim.width !== maxWidth || extDim.height !== maxHeight) {
      console.log(`  Padding extracted image to ${maxWidth}x${maxHeight}`);
      padImage(extractedPath, maxWidth, maxHeight);
    }

    // Compare
    const diffPath = path.join(screenshotDir, `diff-${test.name}.png`);
    try {
      execSync(`compare -metric NCC "${livePath}" "${extractedPath}" "${diffPath}"`);
      console.log(`  Visual diff saved to ${diffPath}`);
    } catch (e) {
      if (e.status === 1) {
        console.log(`  Differences found. Diff image saved.`);
      } else {
        console.error(`  Compare error: ${e.message}`);
      }
    }
  }

  await browser.close();
}

run().catch(console.error);
