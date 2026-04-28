import puppeteer from "puppeteer";

export const generatePdfBuffer = async (htmlContent) => {
  let browser;
  try {
    browser = await puppeteer.launch({ 
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    const content = `
      <html>
      <head>
        <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
          @page { margin: 20px; }
          body { 
            font-family: 'Inter', sans-serif; 
            margin: 0; 
            padding: 40px 60px; 
            color: #111827; 
            line-height: 1.5;
            background: #fff;
            -webkit-print-color-adjust: exact;
          }
          /* Reset for form elements that might be passed from the live editor */
          textarea, input { 
            border: none !important; 
            background: transparent !important; 
            padding: 0 !important; 
            margin: 0 !important; 
            width: 100% !important; 
            font-family: inherit !important; 
            font-size: inherit !important; 
            color: inherit !important; 
            resize: none !important;
            outline: none !important;
            display: block !important;
          }
          /* Ensure specific text styles match the HUD precisely */
          h1 { letter-spacing: -0.025em !important; line-height: 1 !important; }
          .resume-container { width: 100%; max-width: 800px; margin: auto; }
          hr { border-color: #e5e7eb !important; margin: 12px 0 !important; }
          
          /* Hide AI suggestion boxes and HUD elements if they accidentally leak into the HTML */
          .accept-button, .ignore-button, .ai-badge { display: none !important; }
          
          /* Print-specific spacing adjustments */
          .mb-8 { margin-bottom: 2rem !important; }
          .mt-6 { margin-top: 1.5rem !important; }
        </style>
      </head>
      <body>
        <div class="resume-container">
          ${htmlContent}
        </div>
      </body>
      </html>
    `;
    
    await page.setContent(content, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
    
    await browser.close();
    return pdfBuffer;
  } catch (error) {
    if (browser) await browser.close();
    throw new Error("PDF generation failed: " + error.message);
  }
};
