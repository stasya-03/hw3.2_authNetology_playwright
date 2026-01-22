import { test, expect } from '@playwright/test';
const {email, password, wrongEmail} = require("../user")

test('Successful authorization', async ({ page }) => {

  await page.goto('https://netology.ru/');

  await page.getByRole('link', { name: 'Войти' }).click();
  await page.getByText('Войти по почте').click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill(password);
  await page.getByTestId('login-submit-btn').click();
  await page.locator('[data-testid="advanced-iframe"]').contentFrame().getByTestId('silhouette-container');
});

test('Unsuccessful authorization', async ({ page }) => {
  await page.goto('https://netology.ru/');
  await page.getByRole('link', { name: 'Войти' }).click();
  await page.getByText('Войти по почте').click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(wrongEmail);
  await page.getByTestId('login-submit-btn').click();
  await page.getByText('Неверный email');
});
