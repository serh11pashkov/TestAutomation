# Лабораторна робота №9: Контейнеризація та CI/CD (Docker, GitHub Actions, шардування, Allure)

**Виконав:** Пашков Сергій Андрійович  
**Група:** ІПЗ-2-2  
**Варіант:** 8 (`docker compose` із сервісом API з лабораторної №5)

---

## Реалізовані компоненти
- `Dockerfile` та `.dockerignore` — відтворюване контейнерне середовище (`mcr.microsoft.com/playwright:v1.65.1-noble`).
- `.github/workflows/tests.yml` — трирівневий конвеєр CI/CD (`quick` → `smoke` → `regression` на 4 шардах + `report` із об'єднанням blob-звітів, а також завдання `compose-api`).
- Теги `@smoke` на критичних сценаріях (`login`, `inventory`, `checkout`) та іменовані кроки `test.step(...)` для звіту **Allure**.
- `docker-compose.yml` + `api/` + `tests/api/orders-api.spec.ts` (**Варіант 8**) — окремий сервіс Orders API з лабораторної №5 та контейнерний сервіс тестів, що до нього звертається.

## Запуск
```bash
# Локально
npm ci
npm run lint
npx tsc --noEmit
npx playwright test --grep @smoke
npx playwright test

# Генерація звіту Allure
npx allure generate allure-results --clean -o allure-report

# Docker та Docker Compose (Варіант 8)
docker build -t shop-tests .
docker compose up --build --abort-on-container-exit --exit-code-from tests
```
