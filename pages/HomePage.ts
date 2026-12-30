import { Page, Locator } from "@playwright/test";
export class HomePage {
    readonly page: Page;
    readonly homePageHeading: Locator;
    readonly bagPackaddToCartButton: Locator;
    readonly bagPackRemoveButton: Locator;
    readonly cartIcon: Locator;

    constructor(page: Page) {
        this.page = page;
        this.homePageHeading = page.getByText("Swag Labs");
        this.bagPackaddToCartButton = page.locator("#add-to-cart-sauce-labs-backpack");
        this.bagPackRemoveButton = page.locator("#remove-sauce-labs-backpack");
        this.cartIcon = page.locator(".shopping_cart_link");
    }
    async bagpackAddToCart() {
        await this.bagPackaddToCartButton.click();
    }
    async gotocart() {
        await this.cartIcon.click();

    }

}
