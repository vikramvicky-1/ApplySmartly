import puppeteer from 'puppeteer';

async function testScrapeDirect() {
  const jk = 'eadffe6d2c0ec12d';
  const url = `https://www.indeed.com/viewjob?jk=${jk}`;
  console.log(`Testing Direct Indeed Scrape for: ${url}`);
  
  const browser = await puppeteer.launch({ 
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
    
    await page.goto(url, { waitUntil: "networkidle2" });
    await new Promise(r => setTimeout(r, 3000));
    
    const content = await page.evaluate(() => {
      const title = document.querySelector('h1')?.innerText || document.title;
      const jobDesc = document.querySelector('#jobDescriptionText')?.innerText || "NOT FOUND";
      return { title, jobDescSnippet: jobDesc.substring(0, 500) };
    });
    
    console.log("--- RESULTS ---");
    console.log("Title:", content.title);
    console.log("Found Desc:", content.jobDescSnippet !== "NOT FOUND");
    console.log("Snippet:", content.jobDescSnippet);
    
    await browser.close();
  } catch (err) {
    console.error("Error:", err.message);
    if (browser) await browser.close();
  }
}

testScrapeDirect();
