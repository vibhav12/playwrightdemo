import {test as base, expect} from '@playwright/test'    // imported Playwright's test object as `base`

// Import all four Page Object Model classes

import { LoginPage } from '../pages/LoginPage'
import { ProductsPage } from '../pages/ProductsPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'

// Creating a TypeScript interface


type MyFixtures = {
    loginPage : LoginPage;            // type declaration - does not create a LoginPage object
    productsPage : ProductsPage;
    cartPage : CartPage;
    checkoutPage : CheckoutPage;        // type declaration - does not create a CheckoutPage object
}


export const test = base.extend<MyFixtures>({
    loginPage : async ({page}, use)=>{
        const loginPage = new LoginPage(page);

        await use(loginPage)

    },

    productsPage : async ({page}, use)=>{
        const productsPage = new ProductsPage(page);

        await use(productsPage)

    },

    cartPage : async ({page}, use)=>{
        const cartPage = new CartPage(page);

        await use(cartPage)

    },

    checkoutPage : async ({page}, use)=>{
        const checkoutPage = new CheckoutPage(page);

        await use(checkoutPage)

    }
})

export { expect } from '@playwright/test'