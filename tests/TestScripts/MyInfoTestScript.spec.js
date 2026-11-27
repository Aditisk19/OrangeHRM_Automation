import { test, expect } from "@playwright/test"; 

import { LoginAction } from "../PageActions/LoginPageActions.spec.js";

import { MyInfoAction } from "../PageActions/MyInfoPageAction.spec.js";

test("Update My Info Personal Details", async ({ page }) => { 

const loginActionRef = new LoginAction(page, expect); 
const myinfo = new MyInfoAction(page, expect); 

await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); 
await loginActionRef.enterusername('Admin');  
await loginActionRef.enterpassword('admin123');
await loginActionRef.clickloginbutton(); 
await myinfo.clickmyinfo(); 
await myinfo.enterfirstname("Aditi"); 
await myinfo.entermiddlename("Sunil"); 
await myinfo.enterlastname("Kulkarni"); 
await myinfo.enteremployeeid("12345"); 
await myinfo.enterotherid("ADU"); 
await myinfo.enterdriverslicense("B12345678"); 
await myinfo.enterlicenseexpiry("2025-10-02"); 
await myinfo.selectnationality("Indian"); 
await myinfo.selectmaritalstatus("Unmarried"); 
await myinfo.enterdateofbirth("2003-09-19"); 
await myinfo.selectfemale(); 
await myinfo.clicksavebutton(); 
});