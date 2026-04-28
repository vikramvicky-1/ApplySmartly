import puppeteer from 'puppeteer';

async function testScrape() {
  const url = 'https://in.indeed.com/?r=us&vjk=eadffe6d2c0ec12d';
  console.log(`Testing Indeed Scrape for: ${url}`);
  
  const browser = await puppeteer.launch({ 
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
  });
  
  try {
    const page = await browser.newPage();
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
    
    console.log("Navigating...");
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });
    
    console.log("Waiting 5s for content...");
    await new Promise(r => setTimeout(r, 5000));
    
    const content = await page.evaluate(() => {
      const title = document.title;
      const body = document.body.innerText;
      const jobDesc = document.querySelector('#jobDescriptionText')?.innerText || "NOT FOUND";
      const indeedIframe = !!document.querySelector('iframe[src*="indeed"]');
      return { title, jobDesc, indeedIframe, bodySnippet: body.substring(0, 1000) };
    });
    
    console.log("--- RESULTS ---");
    console.log("Title:", content.title);
    console.log("Job Desc Selector Found:", content.jobDesc !== "NOT FOUND");
    console.log("Indeed Iframe detected:", content.indeedIframe);
    console.log("Body Snippet (first 1000 chars):", content.bodySnippet);
    
    await browser.close();
  } catch (err) {
    console.error("Error:", err.message);
    if (browser) await browser.close();
  }
}

testScrape();
