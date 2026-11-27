import {test,expect} from '@playwright/test';


test('Testing the web table columns data',async({page})=>{

    await page.goto('https://awesomeqa.com/webtable1.html');

    const rows= page.locator('//table[@class="tsc_table_s13"]/tbody/tr');
    const rowscount= await rows.count();

    for (let i=0;i<=rowscount-1;i++)
    {
        const colsdata= await rows.nth(i).locator('td').allInnerTexts();
        console.log(`Row${i+1}:`,colsdata);

    }
    await page.pause();
});