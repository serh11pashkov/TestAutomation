import { test, expect } from './fixtures';

test.describe('Кошик (тести, згенеровані та перевірені за аудитом ШІ)', () => {
  test('видалення товару з кошика оновлює список і лічильник', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.header.openCart();

    await expect(cartPage.items).toHaveCount(2);
    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.header.cartBadge).toHaveText('1');
  });

  test('кнопка Continue Shopping повертає до каталогу', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();

    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cards).toHaveCount(6);
  });
});
