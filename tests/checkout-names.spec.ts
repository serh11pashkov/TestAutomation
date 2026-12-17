import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';
import names from './data/tricky-last-names.json';

test.describe('Межові значення прізвища у формі оформлення', () => {
  for (const { value, reason } of names) {
    test(`прізвище: ${reason}`, async ({
      inventoryPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

      if (value === '') {
        await expect(checkoutPage.error).toBeVisible();
        await expect(checkoutPage.error).toContainText(/Last Name is required/);
        await expect(page).toHaveURL(/checkout-step-one\.html/);
      } else {
        await expect(page).toHaveURL(/checkout-step-two\.html/);
        await expect(checkoutPage.overviewTitle).toBeVisible();
      }
    });
  }
});
