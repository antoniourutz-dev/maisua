import { test, expect, type Page } from '@playwright/test';

const btn = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
async function open(page: Page, index: number) {
  await page.locator('.bay-card').nth(index).click();
  await expect(page.locator('.bay-board')).toBeVisible();
}
async function win(page: Page, sail = false) {
  await btn(page, sail ? 'Navegar' : 'Comprobar').click();
  await expect(page.locator('.bay-win')).toBeVisible();
  await btn(page, 'Volver').click();
}
test('Ocho tableros jugables, soluciones independientes y puntos separados de las estrellas', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?curso=lh3');
  await btn(page, 'Explorar la bahía').click();
  await open(page, 0);
  for (const name of ['Este', 'Norte']) {
    await page.locator('.bay-tools select').selectOption({ label: '4' });
    await btn(page, name).click();
  }
  await win(page, true);
  await open(page, 1);
  for (const n of [0, 1, 5, 6]) await page.locator('.bay-land button').nth(n).click();
  await win(page);
  await open(page, 2);
  for (const n of [0, 2, 8, 25, 31]) {
    const i = Math.floor(n / 6) * 3 + 2 - (n % 6);
    await page.locator('.bay-glass button').nth(i).click();
  }
  await win(page);
  await open(page, 3);
  await btn(page, 'Añadir 0,20 €').click();
  await btn(page, 'Añadir 0,20 €').click();
  await win(page);
  await open(page, 4);
  await btn(page, '1/4').last().click();
  await btn(page, '1/4').last().click();
  await win(page);
  await open(page, 5);
  for (let i = 0; i < 3; i++) await btn(page, '+1 kg').click();
  await win(page);
  await open(page, 6);
  for (const animal of ['Pato', 'Garza', 'Garza', 'Garza', 'Gaviota', 'Gaviota'])
    await btn(page, 'Subir ' + animal).click();
  await win(page);
  await open(page, 7);
  for (const [j, n] of [1, 0, 3, 2].entries()) {
    await page.locator('.bay-animals button').nth(n).click();
    await page.locator('.bay-houses button').nth(j).click();
  }
  await win(page);
  await page.reload();
  await expect(page.locator('.bay-banner')).toContainText('8 / 64');
  await expect(page.locator('.score')).toHaveText('0');
  await btn(page, 'Mi informe').click();
  await expect(page.locator('.lh-report')).toContainText('1 sin ayuda');
  await page.locator('.course-strip a').filter({ hasText: '4.º Primaria' }).click();
  await expect(page.locator('.bay-banner')).toContainText('0 / 64');
});
test('Una pista no se convierte en acierto independiente y se puede corregir y deshacer', async ({
  page,
}) => {
  await page.goto('/?curso=lh3');
  await btn(page, 'Explorar la bahía').click();
  await open(page, 1);
  await page.locator('.bay-land button').first().click();
  await btn(page, 'Comprobar').click();
  await expect(page.locator('.bay-error')).toContainText('Faltan parcelas');
  await btn(page, 'Deshacer').click();
  await btn(page, 'Dame una pista').click();
  await page.reload();
  for (const n of [0, 1, 5, 6]) await page.locator('.bay-land button').nth(n).click();
  await btn(page, 'Comprobar').click();
  await btn(page, 'Siguiente misión').click();
  await expect(page.locator('.bay-levels [aria-current]')).toHaveText('2');
  await btn(page, 'Mi informe').click();
  const row = page.locator('.lh-stat').filter({ hasText: 'Huertas de la ría' });
  await expect(row).toContainText('0 sin ayuda');
  await expect(row).toContainText('1/8');
});
test('Práctica numérica, criterios y progreso tras recargar', async ({ page }) => {
  await page.goto('/?curso=lh3');
  await btn(page, 'Empezar').click();
  await page.getByText('Reviso mi trabajo', { exact: false }).click();
  await page.locator('.lh-rubric input').first().check();
  const input = page.getByLabel('Resultado numérico');
  await input.fill('99');
  await btn(page, 'Comprobar').click();
  await expect(page.locator('.lh-number')).toContainText('Revisa el cálculo');
  await page.reload();
  await page.locator('.lh-rubric summary').click();
  await expect(page.locator('.lh-rubric input').first()).toBeChecked();
  await input.fill('200');
  await btn(page, 'Comprobar').click();
  await expect(page.locator('.lh-number')).toContainText('Resueltos 1/8');
  await expect(page.locator('.lh-number')).toContainText('sin ayuda 0');
  await btn(page, 'Otro problema').click();
  await input.fill('300');
  await btn(page, 'Comprobar').click();
  await btn(page, 'Mi informe').click();
  await expect(page.locator('.lh-report')).toContainText('2 / 144');
});
for (const width of [320, 390, 820, 1440]) {
  test('La bahía en euskera · ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/?curso=lh4');
    await btn(page, 'Euskara').click();
    await btn(page, 'Badia arakatu').click();
    for (let i = 0; i < 8; i++) {
      await open(page, i);
      await btn(page, 'Misioa 8').click();
      await btn(page, 'Eman pista bat').click();
      await expect(page.locator('.bay-hint')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      ).toBeLessThanOrEqual(0);
      const box = await page.locator('.bay-board').boundingBox();
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      await btn(page, 'Itzuli').click();
    }
  });
}
test('Enlace directo, regreso al tema y enunciado numérico en dos lenguas', async ({ page }) => {
  await page.goto('/?curso=lh4&modo=juegos');
  await expect(page.locator('.bay-card')).toHaveCount(8);
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.lh-area').filter({ hasText: 'Matemáticas' }).click();
  await expect(page.locator('.lh-rowcard')).toHaveCount(18);
  await page.locator('.lh-rowcard').first().click();
  await expect(page.locator('.lh-number h3')).toContainText('2129');
  await btn(page, 'Euskara').click();
  await expect(page.locator('.lh-number h3')).toContainText('2129');
  await btn(page, 'Castellano').click();
  await page.locator('.lh-back').filter({ hasText: 'Matemáticas' }).click();
  await page.locator('.lh-rowcard').filter({ hasText: 'El paquete oculto' }).click();
  await btn(page, 'Carga a bordo').click();
  await btn(page, 'Volver').click();
  await expect(page.locator('.lh-reader h1')).toContainText('El paquete oculto');
});
