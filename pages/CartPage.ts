import { Page, Locator } from "@playwright/test";
export class CartPage {
    readonly page: Page;
    readonly bagPackItemButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.bagPackItemButton = page.getByRole('button', { name: "View details for Sauce Labs Backpack" });

    }

}