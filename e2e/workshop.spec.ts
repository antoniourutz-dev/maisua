import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).first();
const studio = async (page: Page) => {
  await page.locator('.mast nav button').filter({ hasText: 'Mi taller' }).click();
  await expect(page.locator('.workshop')).toBeVisible();
};

for (const [width, height] of [
  [320, 568],
  [740, 360],
  [820, 1180],
  [1280, 720],
  [2560, 1440],
  [3840, 2160],
]) {
  test('Inicio, taller y editor en ' + width + ' × ' + height, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const home = page.locator('main .page').first();
    await expect(home).toBeVisible();
    expect((await home.boundingBox())!.width).toBeGreaterThan(width * 0.72);
    await studio(page);
    await expect(page.locator('.new-formats button')).toHaveCount(5);
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(width + 1);
    await page.locator('.templates button').first().click();
    const art = page.locator('.artPaper');
    await expect(art).toBeVisible();
    await expect.poll(async () => (await art.boundingBox())?.width).toBeGreaterThan(width * 0.42);
    const box = (await art.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
    expect(box.y + box.height).toBeLessThanOrEqual(height + 1);
    await button(page, 'Presentar').click();
    await button(page, 'Siguiente').click();
    await expect(page.locator('dialog')).toContainText('2 / 4');
    await button(page, 'Salir').click();
  });
}

test('Mover una forma y recuperar un diseño con sus notas tras volver a abrirlo', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await studio(page);
  await page.locator('.templates button').first().click();
  await button(page, 'Elementos').click();
  await button(page, 'Corazón').click();
  const selection = page.locator('.selection');
  await expect(selection).toBeVisible();
  const b = (await selection.boundingBox())!;
  const x = b.x + b.width / 2,
    y = b.y + b.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 90, y + 15, { steps: 10 });
  await page.mouse.up();
  await expect.poll(async () => (await selection.boundingBox())?.x).toBeGreaterThan(b.x + 70);
  await button(page, 'Notas y revisión').click();
  await page.locator('.panelContent textarea').fill('Revisar el mapa.');
  await button(page, 'Descargar').click();
  const normal = testInfo.outputPath('proyecto.maisua');
  const download = page.waitForEvent('download');
  await page.locator('.panelContent button').filter({ hasText: 'Copia .maisua' }).click();
  await (await download).saveAs(normal);
  const copy = JSON.parse(await readFile(normal, 'utf8'));
  expect(copy.slides[0].art.layers.at(-1).kind).toBe('heart');
  expect(copy.slides[0].notes).toBe('Revisar el mapa.');
  await button(page, 'Volver a mis diseños').click();
  await expect(page.locator('.deck-cover')).toHaveCount(1);
  await page.reload();
  await studio(page);
  await button(page, 'Diseños').click();
  await page.locator('.attach input').setInputFiles(normal);
  await button(page, 'Notas y revisión').click();
  await expect(page.locator('.panelContent textarea')).toHaveValue('Revisar el mapa.');
  await button(page, 'Volver a mis diseños').click();
  await expect(page.locator('.deck-cover')).toHaveCount(2);
});

test.describe('Pantalla táctil', () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });
  test('Editar un cartel y ensayar en horizontal', async ({ page }) => {
    await page.goto('/');
    await studio(page);
    await page.locator('.new-formats button').nth(1).tap();
    await button(page, 'Texto').tap();
    await button(page, 'Añadir un título').tap();
    await page.locator('.directText').fill('Nire kartela');
    await page.keyboard.press('Escape');
    await expect(page.locator('.artPaper')).toContainText('Nire kartela');
    await button(page, 'Notas y revisión').tap();
    await button(page, 'Ensayar con cronómetro').tap();
    await page.setViewportSize({ width: 812, height: 375 });
    await expect(page.locator('dialog')).toContainText('Nire kartela');
    await button(page, 'Salir').tap();
  });
});
