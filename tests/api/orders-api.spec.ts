import { test, expect } from '@playwright/test';

test.describe('Orders API (Docker Compose, Варіант 8)', () => {
  test('перевірка стану сервісу /health', async ({ request }) => {
    const res = await request.get('/health');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ status: 'ok' });
  });

  test('авторизація та створення замовлення через API', async ({ request }) => {
    const loginRes = await request.post('/auth/login', {
      data: { email: 'alice@example.com', password: 'Secret123' },
    });
    expect(loginRes.status()).toBe(200);
    const { accessToken } = await loginRes.json();
    expect(accessToken).toBeTruthy();

    const orderRes = await request.post('/orders', {
      headers: { Authorization: `Bearer ${accessToken}` },
      data: {
        items: [{ sku: 'SKU-1', price: 100, qty: 2 }],
      },
    });
    expect(orderRes.status()).toBe(201);
    const order = await orderRes.json();
    expect(order.id).toBeTruthy();
    expect(order.subtotal).toBe(200);

    const getRes = await request.get(`/orders/${order.id}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    expect(getRes.status()).toBe(200);
  });
});
