# Індивідуальний проєкт: Комплексний тестовий фреймворк (Лабораторна робота №10)

**Виконав:** Пашков Сергій Андрійович  
**Група:** ІПЗ-2-2  
**Варіант:** 8

---

## Призначення та структура проєкту
Фреймворк поєднує три рівні автоматизованого тестування відповідно до піраміди тестування:
1. **Модульний рівень (Unit, Vitest):** `src/discount.ts` та `tests/unit/discount.test.ts` (8 сценаріїв — перевірка знижок, меж `1999/2000/2001`, обмеження промокоду `0.25`, обробка `INVALID_PROMO`).
2. **Рівень API (Playwright API + Docker Compose):** `api/` (Orders API з лабораторної №5) та `tests/api/orders-api.spec.ts` (2 сценарії — `/health`, авторизація та створення/читання замовлення).
3. **Рівень UI (Playwright E2E, Swag Labs):**
   - `tests/pages/` та `tests/components/` — Page Object Model (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`, `Header`, `ProductCard`).
   - `tests/fixtures/index.ts` та `tests/data/factories.ts` — фікстури, збережений стан `storageState` (`.auth/`), детермінований Faker (`auto: true`).
   - `tests/data/tricky-last-names.json` + `tests/checkout-names.spec.ts` — 15 межових значень прізвища, згенерованих ШІ та перевірених вручну.
   - `tests/cart.spec.ts` — 2 тести кошика, згенеровані й відібрані після аудиту ШІ.
   - `tests/visual.spec.ts` — 2 візуальні тести (`@visual`) із маскуванням динамічних елементів.
   - `tests/login.spec.ts`, `tests/inventory.spec.ts`, `tests/checkout.spec.ts`, `tests/variant8-glitch.spec.ts` — 12 базових і варіантних тестів.

Разом у фреймворку реалізовано **41 сценарій** на трьох рівнях.

---

## Запуск локально та в контейнері
```bash
# Встановлення залежностей
npm ci

# Лінтер та перевірка типів
npm run lint
npx tsc --noEmit

# Модульні тести (Vitest)
npm run test:unit

# Наскрізні UI-тести (Playwright)
npx playwright test
npx playwright test --workers=4 --repeat-each=5

# Оновлення візуальних еталонів
npx playwright test --grep @visual --update-snapshots

# Docker та Docker Compose
docker build -t shop-tests .
docker compose up --build --abort-on-container-exit --exit-code-from tests
```

## Опис конвеєра CI/CD (`.github/workflows/tests.yml`)
1. `quick` — `npm ci`, ESLint (`npm run lint`), TypeScript (`npx tsc --noEmit`).
2. `smoke` — критичні тести `@smoke` у контейнері `mcr.microsoft.com/playwright:v1.65.1-noble`.
3. `regression` — повний набір у 4 паралельних шардах (`fail-fast: false`, `--reporter=blob`).
4. `report` — об'єднання звітів усіх шардів (`merge-reports --reporter=html`, `if: always()`).
5. `compose-api` — запуск сервісу API та API-тестів у `docker compose`.
