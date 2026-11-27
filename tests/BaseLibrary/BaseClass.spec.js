import { expect } from '@playwright/test';

export class BaseClass {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.expect = expect;
    }

    async launchbrowserandgotourl(url) {
        await this.page.goto(url);
    }

    async closebrowser() {
        // await this.page.close();
    }
}