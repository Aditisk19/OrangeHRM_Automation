
import { LoginPage } from "../PageObject/LoginPageObject.spec.js";

export class LoginAction extends LoginPage {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */

    constructor(page, expect) {
        super(page, expect);
    }

    async enterusername(username) {
        await this.username.fill(username);
    }

    async enterpassword(password) {
        await this.password.fill(password);
    }

    async clickloginbutton() {
    await this.login_button.click({ timeout: 10000 });
    console.log("Login button clicked");
}
}
