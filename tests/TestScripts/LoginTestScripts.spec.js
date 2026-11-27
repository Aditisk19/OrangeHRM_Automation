import { test, expect } from '@playwright/test';
 import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
// test.describe('Login Tests', () => {
//   test('Valid login test', async ({ page }) => {
//     const loginActionRef = new LoginAction(page, expect);

//     await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     await loginActionRef.enterusername('Admin');
//     // await loginActionRef.waitforsometime(3);npx playwright test tests/TestScripts/LoginTestScripts.spec.js --project=chromium --headed
    
//     await loginActionRef.enterpassword('admin123');
//     // await loginActionRef.waitforsometime(3);
    
//     await loginActionRef.clickloginbutton();
//     await loginActionRef.closebrowser();
//   });
// });



test.describe('Login Tests', () => {
  test('Valid login test', async ({ page }) => {
    const loginActionRef = new LoginAction(page, expect);

    try {
      await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
      await loginActionRef.enterusername('Admin');      
      await loginActionRef.enterpassword('admin123');      
      await loginActionRef.clickloginbutton();
    } catch (error) {
      console.error('Test execution failed during login ', error);
      throw error; 
    } finally {
      await loginActionRef.closebrowser();
    }
  });
});