[![Playwright Tests](https://github.com/EvgeniySer/control-dot-1-Support_Testing_Evgeniy_S/actions/workflows/playwright.yml/badge.svg)](https://github.com/EvgeniySer/control-dot-1-Support_Testing_Evgeniy_S/actions/workflows/playwright.yml)

# Проверка списка студентов в Playwright

Учебный сайт на React основан на [проекте H3mWl](https://gitverse.ru/hexlet-college/v1-Evgenskiy-H3mWl). Добавлены форма поиска и страница «О сайте».

## Тесты

В [tests/application.spec.js](tests/application.spec.js) три независимых теста на JavaScript.

1. Проверяем заголовок «Список студентов».
2. Проверяем наличие Alexey Petrov, вводим Ivanova и нажимаем «Найти». В списке должна остаться только Anna Ivanova.
3. Нажимаем «О сайте» и проверяем адрес и заголовок второй страницы.

## Запуск в VS Code

Установите Node.js 22 или 24 с npm. Откройте папку с package.json и выполните в терминале команды

```sh
npm ci
npx playwright install chromium
npm test
```

Playwright сам запускает сайт на http://127.0.0.1:8080 и открывает Chromium для тестов.

- Для запуска с видимым браузером выполните `npx playwright test --headed`.
- Для пошагового просмотра выполните `npx playwright test --debug`.
- Для просмотра отчёта выполните `npx playwright show-report`.
- Для ручной работы с сайтом выполните `npm run dev` и откройте указанный адрес.

## Результат запуска

![Отчёт Playwright по трём тестам](result.png)
