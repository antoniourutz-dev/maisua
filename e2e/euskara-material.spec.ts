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

test('la ayuda visual coincide con el tema en las 40 prácticas nuevas', async ({ page }) => {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.cover').filter({ has: page.locator('h3', { hasText: /^Euskara/ }) }).first().click();
  await page.getByRole('button', { name: /Praktikatu irakasgai hau/ }).first().click();
  const select = page.getByLabel(/Aukeratu ariketa/);
  const declension = page.getByRole('img', { name: 'Euskararen deklinabide kasu nagusiak', exact: true });
  const writing = page.getByRole('img', { name: 'Testu egitura eta antolatzaileak', exact: true });
  for (let index = 6; index < 46; index++) {
    await select.selectOption(String(index));
    await page.getByRole('button', { name: 'Ikusi laguntza-eskema bisuala', exact: true }).click();
    await expect(index < 26 ? declension : writing, 'Ayuda del ejercicio ' + (index + 1)).toBeVisible();
    await expect(index < 26 ? writing : declension).toHaveCount(0);
  }
  await select.selectOption('14');
  await expect(page.getByRole('heading', { name: /leiho urdinak daude/ })).toBeVisible();
  await select.selectOption('32');
  await expect(page.getByRole('button', { name: /taldeak lasaiago sar daitezen/ })).toBeVisible();
});
