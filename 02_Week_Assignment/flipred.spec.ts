import {test,chromium, webkit} from "@playwright/test"

test('Test for RedBus',async()=> {
    const edgeBrowser = await chromium.launch(
        {
            channel: 'msedge',  
            headless: false
        }
    )
   
    const edgeContext = await edgeBrowser.newContext()
    const edgePage = await edgeContext.newPage()
    await edgePage.goto('https://www.flipkart.com/')
    console.log('Edge Title:', await edgePage.title());
    console.log(await edgePage.url());
    const safariBrowser = await webkit.launch(
        {   
            headless: false 

        });
    const safariContext = await safariBrowser.newContext();
    const safariPage = await safariContext.newPage();
    await safariPage.goto('https://www.redbus.in/');
    console.log('Safari Title:', await safariPage.title());
    console.log(await safariPage.url());
});