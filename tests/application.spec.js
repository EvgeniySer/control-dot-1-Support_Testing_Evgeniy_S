import { test, expect } from '@playwright/test';

test('На главной странице есть заголовок', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Список студентов');
});

test('Поиск по фамилии оставляет одного студента', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Alexey Petrov')).toBeVisible();
  await page.getByLabel('Имя или фамилия').fill('Ivanova');
  await page.getByRole('button', { name: 'Найти' }).click();
  await expect(page.locator('h2')).toHaveText(['Anna Ivanova']);
});

test('Ссылка открывает страницу «О сайте»', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'О сайте' }).click();
  await expect(page).toHaveURL('/about.html');
  await expect(page.locator('h1')).toHaveText('О сайте');
});
