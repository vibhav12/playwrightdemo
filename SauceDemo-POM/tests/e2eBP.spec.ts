import { test, expect } from '@playwright/test';

// import user from '../test-data/testData.json'
import { userData } from '../test-data/testData.js'

import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pageswithBP/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

// for (const user of userData){

// test(`SauceDemo - Complete E2E Purchase Flow using ${user.username}`, async ({ page }) => {
    test(`SauceDemo - Complete E2E Purchase Flow`, async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');
    // await loginPage.login(user.username, user.password);
    // await loginPage.enterUsername('');
    // await loginPage.enterPassword('');
    // await loginPage.clickLogin()

    await expect(page).toHaveURL(/inventory/);

    await productsPage.takeScreenshot('products')

    await expect(productsPage.pageTitle).toHaveText('Products')

    // const productList = [
    //     'sauce-labs-backpack',
    //     'sauce-labs-bike-light',
    //     'sauce-labs-bolt-t-shirt'
    // ]

    // for (const product of productList){
    //     await productsPage.addProductToCart(product);
    // }

    const productName = 'sauce-labs-backpack'
    await productsPage.addProductToCart(productName);    

    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openCart();

    await expect(page).toHaveURL(/cart/);

    await expect(cartPage.productName).toHaveText('Sauce Labs Backpack');

    await expect(cartPage.productPrice).toHaveText('$29.99');

    await cartPage.clickCheckout();

    await checkoutPage.enterCustomerDetails('Hassain', 'Basha', '600028');

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');

    await expect(checkoutPage.tax).toHaveText('Tax: $2.40');

    await expect(checkoutPage.total).toHaveText('Total: $32.39');

    await checkoutPage.finishOrder();

    await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!');

    await expect(checkoutPage.confirmationDescription).toContainText('Your order has been dispatched');

    await checkoutPage.backToProducts();
    
})

// }