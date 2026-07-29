const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.goto('file:///' + __dirname + '/ebook/ebook_cabelo_de_volta_90_dias.html', { waitUntil: 'networkidle0' });

  await page.pdf({
    path: __dirname + '/Cabelo de Volta em 90 Dias - Lidy Capilar.pdf',
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  await browser.close();
  console.log('PDF gerado com sucesso!');
})();
