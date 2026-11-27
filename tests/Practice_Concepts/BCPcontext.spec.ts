import { chromium,BrowserContext,Browser,Page } from "@playwright/test";

async function run(){

    let browser:Browser = await chromium.launch({headless:false});
    console.log ("Browser Launched",browser);


    let context: BrowserContext = await browser.newContext();
    console.log("context created",context);

    let page: Page = await context.newPage();
    console.log("page created",page);

    await page.goto("https://app.vwo.com/login");


    await page.close();

    await context.close();

    await browser.close();
     

    
}


run();

