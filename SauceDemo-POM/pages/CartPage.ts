import { Page, Locator } from '@playwright/test'

export class CartPage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.pageTitle = page.locator('.title');
        this.productName = page.locator('.inventory_item_name');
        this.productPrice = page.locator('.inventory_item_price');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('data-test="continue-shopping"');

    }

    async clickCheckout() {
        await this.checkoutButton.click()
    }

    async continueShopping() {
        await this.continueShoppingButton.click()
    }

}
