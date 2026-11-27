
import { test, expect } from '@playwright/test';

import { LoginAction } from "../PageActions/LoginPageActions.spec.js";
import { AdminAction } from '../PageActions/AdminPageAction.spec.js';

test.describe('Admin Role Tests', () => {

    test('Verify Admin Status Filter', async ({ page }) => {

        const loginRef = new LoginAction(page, expect);

        await loginRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/'
        );

        // Add your existing login steps here

        const adminRef = new AdminAction(page, expect);

        // Click on Admin menu
        await adminRef.ClickOnAdminMenu();

        // Click on Status dropdown
        await adminRef.ClickOnStatusDropdown();

    });

});
