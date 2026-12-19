import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Euskara: las 46 prácticas son accesibles en móvil y se corrigen al responder', async ({ page }) => {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.cover').filter({ has: page.locator('h3', { hasText: /^Euskara/ }) }).first().click();
  await page.getByRole('button', { name: /Praktikatu irakasgai hau/ }).first().click();
  const select = page.getByLabel(/Aukeratu ariketa/);
  await expect(select.locator('option')).toHaveCount(46);
  await select.selectOption('6');
  await expect(page.getByRole('heading', { name: /Goizean ikasgelan/ })).toBeVisible();
  await page.getByRole('button', { name: 'ikasgelan', exact: true }).click();
  await expect(page.getByText('Ikasgelan da lekua.', { exact: false })).toBeVisible();
  await select.selectOption('26');
  await page.getByRole('button', { name: 'Hiru / herri', exact: true }).click();
  await expect(page.getByText('hasierako h-rekin idazten dira batuan', { exact: false })).toBeVisible();
  await select.selectOption('45');
  await expect(select).toHaveValue('45');
  const noHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  expect(noHorizontalOverflow).toBe(true);
});
