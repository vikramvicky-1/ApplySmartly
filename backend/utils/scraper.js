import puppeteer from "puppeteer";

export const scrapeJobWithBrowser = async (url) => {
  let browser;
  try {
    browser = await puppeteer.launch({ 
      headless: "new",
      args: [
        '--no-sandbox', 
        '--disable-setuid-sandbox', 
        '--disable-blink-features=AutomationControlled',
        '--window-size=1920,1080'
      ]
    });
    
    const page = await browser.newPage();
    
    // Evade some basic bot detections
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
    await page.setExtraHTTPHeaders({
      'Accept-Language': 'en-US,en;q=0.9',
    });
    
    // Transform URLs to direct view formats to increase scraping success (avoiding login walls)
    let finalUrl = url;
    try {
      const urlObj = new URL(url);
      if (url.includes('indeed.com')) {
        const jk = urlObj.searchParams.get('vjk') || urlObj.searchParams.get('jk');
        if (jk) finalUrl = `https://www.indeed.com/viewjob?jk=${jk}`;
      } else if (url.includes('linkedin.com')) {
        // Handle collections/recommended/search URLs that have currentJobId
        const jobId = urlObj.searchParams.get('currentJobId') || url.match(/\/view\/(\d+)/)?.[1];
        if (jobId) {
          finalUrl = `https://www.linkedin.com/jobs/view/${jobId}/`;
        }
      }
    } catch (e) {
      console.warn("URL Transformation failed:", e.message);
    }

    // Go to URL
    await page.goto(finalUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
    
    // UI Helpers: Try to find common job containers
    const titleSelectors = [
      'h1', 
      '.jobsearch-JobInfoHeader-title', 
      '.top-card-layout__title', 
      '.jobs-details-top-card__job-title',
      '.topcard__title'
    ];
    
    const descSelectors = [
      '#jobDescriptionText', // Indeed
      '.show-more-less-html__markup', // LinkedIn Public
      '.jobs-description-content__text', // LinkedIn Private
      '.jobs-description__container', // LinkedIn Alt
      '.jobsearch-JobComponent-description', // Indeed Alt
      '#JobDescriptionContainer', // Glassdoor
      '[data-automation="jobDescription"]', // Seek
      '#job-details', 
      '.description',
      'article',
      'main'
    ];

    // Try to wait for one of the main selectors to appear
    try {
      await Promise.race([
        ...descSelectors.slice(0, 4).map(sel => page.waitForSelector(sel, { timeout: 4000 })),
        new Promise(r => setTimeout(r, 3000))
      ]);
    } catch (e) {}
    
    const data = await page.evaluate((titleSelectors, descSelectors) => {
      // Clean popups
      const junk = document.querySelectorAll('header, footer, nav, .cookie-banner, .modal, [role="dialog"]');
      junk.forEach(el => el.remove());

      let title = document.title;
      for (const sel of titleSelectors) {
        const el = document.querySelector(sel);
        if (el && el.innerText.trim()) {
          title = el.innerText.trim();
          break;
        }
      }

      let description = "";
      for (const sel of descSelectors) {
        const el = document.querySelector(sel);
        if (el && el.innerText.trim().length > 100) {
          description = el.innerText.trim();
          break;
        }
      }

      // Absolute fallback
      if (!description || description.length < 100) {
        description = document.body.innerText;
      }

      return { title, description };
    }, titleSelectors, descSelectors);
    
    await browser.close();
    
    if (!data.description || data.description.trim().length < 50) {
      throw new Error("Job description not found. The page might be locked behind a login wall.");
    }
    
    return data;
  } catch (error) {
    if (browser) await browser.close();
    console.error("Puppeteer Scrape Error:", error.message);
    throw new Error("Failed to extract job details: " + error.message);
  }
};

export const cleanDescription = (text) => {
  if (!text) return "";
  return text
    .replace(/\s+/g, " ")
    .replace(/Apply now|Sign in|Share|Show more|Show less|Report job|Save job/ig, "")
    .trim();
};
