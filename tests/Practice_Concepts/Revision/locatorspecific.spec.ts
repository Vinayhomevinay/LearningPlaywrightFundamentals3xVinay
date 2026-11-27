import {test,expect} from '@playwright/test';

test('Running the appointment flow',async({page})=>{
    
    await page.goto("https://katalon-demo-cura.herokuapp.com/",{ waitUntil:'domcontentloaded'});

    let appointmentLink= page.getByRole("link", { name: "Make Appointment" }).or(page.locator("#btn-make-appointment")).or(page.getByText("Make Appointment"))

    await appointmentLink.click();

    await page.pause();

});