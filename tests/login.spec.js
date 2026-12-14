
import { test, expect } from '@playwright/test';

test('login scenario', async ({ page }) => {
  await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');

  
//normal function, annonymous function, higher order function, call back function, arrow function

//function or method - both are same, only the difference - 

await page.locator("#login1").fill("testuser");
//page.locator("[name='login']");

await page.locator("//input[@type='password']").fill("pass2345");

await page.getByRole('button',{name:'Log In'}).click();

});



