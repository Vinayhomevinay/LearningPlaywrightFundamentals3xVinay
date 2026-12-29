import {test} from '@playwright/test';
import { LoginPage } from './pages/LoginPage';


test.describe('This is a new revision of login',() =>{

test('loginflow check',async({page})=>{

    const loginpage=new LoginPage(page);

    await loginpage.goto();
    await loginpage.loginflow("standard_user","tta_secret");
    await page.pause();
    






});

});