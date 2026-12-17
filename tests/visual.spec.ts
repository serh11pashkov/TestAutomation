import { test, expect } from './fixtures';

test.describe('Візуальне регресійне тестування', () => {
  test(
    'сторінка каталогу відповідає еталону',
    { tag: '@visual' },
    async ({ inventoryPage, page }) => {
      await expect(inventoryPage.cards).toHaveCount(6);
      await expect(page).toHaveScreenshot('inventory.png', {
        fullPage: true,
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
      });
    },
  );

  test(
    'сторінка кошика з маскуванням лічильника кошика',
    { tag: '@visual' },
    async ({ inventoryPage, cartPage, page }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await inventoryPage.header.openCart();
      await expect(cartPage.items).toHaveCount(1);

      await expect(page).toHaveScreenshot('cart-masked.png', {
        fullPage: true,
        animations: 'disabled',
        mask: [cartPage.header.cartBadge],
        maxDiffPixelRatio: 0.01,
      });
    },
  );
});
