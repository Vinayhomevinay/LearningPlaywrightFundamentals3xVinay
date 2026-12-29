import {Page,Locator} from '@playwright/test';

export class LoginPage{

    readonly page:Page;
    readonly username:Locator;
    readonly password:Locator;
    readonly loginbtn:Locator;

    constructor(page:Page){
        this.page=page;
        this.username=page.locator('#user-name');
        this.password=page.locator(`//input[@id='password']`)
        this.loginbtn=page.locator("#login-button")


    }

    async goto()
    {
        await this.page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    }

    async loginflow(username:string,password:string){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();
    }
}