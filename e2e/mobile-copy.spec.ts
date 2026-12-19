import { expect, test, type Page } from '@playwright/test';

const action = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).first();
async function openStudio(page: Page) {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Mi taller' }).click();
  await expect(page.locator('.workshop')).toBeVisible();
  await action(page, 'Diseños').click();
}
const expectedNotes = ['Nota móvil, página uno', 'Nota móvil, página dos'];
test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

test('Copia .maisua: primer toque, foco estable, teclado y recuperación de notas a 390 px', async ({ page, browser }, testInfo) => {
  await openStudio(page);
  await page.locator('.attach input').first().setInputFiles({
    name: 'movil.maisua', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({
      title: 'Descarga móvil', format: 'maisua-slides-v1', theme: 'bosque', subject: 'lengua',
      slides: expectedNotes.map((notes, i) => ({ layout: 'text', title: 'Página ' + (i + 1), body: '', notes })),
    })),
  });
  await action(page, 'Descargar').tap();
  const panel = page.getByRole('complementary', { name: 'Descargar' });
  const button = panel.getByRole('button', { name: /Copia \.maisua/ });
  await button.scrollIntoViewIfNeeded();
  // The download panel must not be resized by focus, even if its list grows
  // (large text, or the extra links shown when preparing a download in parts).
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  const maxBefore = await panel.evaluate(el => getComputedStyle(el).maxHeight);
  await button.focus();
  await expect(button).toBeFocused();
  // Sample through focus/viewport updates rather than accepting a matching first frame.
  const heights = await panel.evaluate(async el => {
    const values: string[] = [];
    for (let i = 0; i < 10; i++) {
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      values.push(getComputedStyle(el).maxHeight);
    }
    return [...new Set(values)];
  });
  expect(heights).toEqual([maxBefore]);
  await panel.getByRole('button', { name: 'Cerrar panel' }).tap();
  await action(page, 'Descargar').tap();
  await button.scrollIntoViewIfNeeded();
  const hit = await button.boundingBox();
  expect(hit).not.toBeNull();
  const first = page.waitForEvent('download', { timeout: 5000 });
  await page.touchscreen.tap(hit!.x + hit!.width / 2, hit!.y + hit!.height / 2);
  const copy = testInfo.outputPath('movil.maisua');
  await (await first).saveAs(copy);

  await panel.getByRole('button', { name: 'Cerrar panel' }).tap();
  await action(page, 'Descargar').tap();
  await button.scrollIntoViewIfNeeded();
  const top = (await panel.boundingBox())!.y;
  const y = (await button.boundingBox())!.y;
  await button.focus();
  expect((await panel.boundingBox())!.y).toBeCloseTo(top, 0);
  expect((await button.boundingBox())!.y).toBeCloseTo(y, 0);
  const byKey = page.waitForEvent('download', { timeout: 5000 });
  await page.keyboard.press('Enter');
  expect((await byKey).suggestedFilename()).toMatch(/\.maisua$/);

  const clean = await browser.newContext({ baseURL: new URL(page.url()).origin, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    const reopened = await clean.newPage();
    await openStudio(reopened);
    await reopened.locator('.attach input').first().setInputFiles(copy);
    await action(reopened, 'Notas y revisión').tap();
    await expect(reopened.locator('.panelContent textarea')).toHaveValue(expectedNotes[0]);
    await action(reopened, 'Cerrar panel').tap();
    await reopened.locator('.pageStrip button').nth(1).tap();
    await action(reopened, 'Notas y revisión').tap();
    await expect(reopened.locator('.panelContent textarea')).toHaveValue(expectedNotes[1]);
  } finally { await clean.close(); }
});
