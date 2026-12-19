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
  await page.locator('.attach input').first().setInputFiles(normal);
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

test('Una copia con demasiadas diapositivas no cambia la biblioteca', async ({ page }) => {
  await page.goto('/');
  await studio(page);
  await page.locator('.templates button').first().click();
  await button(page, 'Volver a mis diseños').click();
  const deckCount = await page.locator('.deck-cover').count();
  expect(deckCount).toBe(1);
  await button(page, 'Diseños').click();
  const deck = {
    title: 'Ejemplo de prueba', format: 'maisua-slides-v1', theme: 'bosque', subject: 'lengua',
    slides: Array.from({ length: 61 }, () => ({ layout: 'text', title: 'Ejemplo', body: '', notes: '' })),
  };
  await page.locator('.attach input').first().setInputFiles({
    name: 'ejemplo.maisua', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(deck)),
  });
  await expect(page.getByRole('alert')).toContainText('supera 60 diapositivas');
  await expect(page.locator('.deck-cover')).toHaveCount(deckCount);
});

test('Un proyecto breve se guarda y ofrece una copia fechada y una vista de impresión', async ({ page }) => {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Proyectos' }).click();
  await page.locator('.cards.projects button').first().click();
  await page.getByLabel('Mi propuesta').fill('Usaré un esquema con dos ejemplos.');
  await expect(page.getByText('Prueba a escribir unas 40 palabras.', { exact: false })).toBeVisible();
  for (const checkbox of await page.getByRole('checkbox').all()) await checkbox.check();
  await button(page, 'Finalizar proyecto').click();
  await expect(page.getByText('Guardado aquí. No se ha enviado a tu centro.')).toBeVisible();
  const download = page.waitForEvent('download');
  await button(page, 'Descargar').click();
  expect((await download).suggestedFilename()).toMatch(/^[a-z0-9-]+-\d{4}-\d{2}-\d{2}\.txt$/);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('p').filter({ hasText: 'Usaré un esquema con dos ejemplos.' })).toBeVisible();
  await expect(button(page, 'Descargar')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.reload();
  await page.locator('.mast nav button').filter({ hasText: 'Proyectos' }).click();
  await page.locator('.cards.projects button').first().click();
  await expect(page.getByLabel('Mi propuesta')).toHaveValue('Usaré un esquema con dos ejemplos.');
  await expect(page.getByText('Guardado aquí. No se ha enviado a tu centro.')).toBeVisible();
});

const sampleCopy = (size: number) => ({
  title: 'Copia de prueba', format: 'maisua-slides-v1', theme: 'bosque', subject: 'lengua',
  slides: Array.from({length:size}, (_,i)=>({layout:'text',title:'Página '+(i+1),body:'',notes:'Nota '+(i+1)})),
});

test('Una copia de 60 se reabre y el editor avisa antes de exportar una copia incompatible', async ({page},testInfo) => {
  await page.goto('/');
  await studio(page);
  await button(page,'Diseños').click();
  const picker = page.locator('.attach input').first();
  await picker.setInputFiles({name:'tope.maisua', mimeType:'application/json',buffer:Buffer.from(JSON.stringify(sampleCopy(60)))});
  await button(page,'Descargar').click();
  const valid = page.waitForEvent('download');
  await page.getByRole('button',{name:/Copia \.maisua/}).click();
  const validPath = testInfo.outputPath('válida.maisua');
  await (await valid).saveAs(validPath);
  expect(JSON.parse(await readFile(validPath,'utf8')).slides).toHaveLength(60);
  await button(page,'Volver a mis diseños').click();
  await picker.setInputFiles(validPath);
  await expect(page.locator('.artPaper')).toBeVisible();

  await button(page,'Añadir página').click();
  await button(page,'Descargar').click();
  const downloadEvents: string[] = [];
  page.on('download', d=>downloadEvents.push(d.suggestedFilename()));
  await page.getByRole('button',{name:/Copia \.maisua/}).click();
  await expect(page.getByRole('alert')).toContainText('supera 60 diapositivas');
  expect(downloadEvents).toEqual([]);
  await expect(page.getByRole('button',{name:/PowerPoint/})).toBeEnabled();
  await expect(page.getByRole('button',{name:/PDF Todas/})).toBeEnabled();
  await button(page,'Preparar .maisua por partes').click();
  await expect(button(page,'Descargar parte 2 de 2')).toBeVisible();
  await expect(page.locator('.artPaper')).toBeVisible();
});

test('Recupera una copia antigua de 61 sin tocar biblioteca ni original', async ({page},testInfo) => {
  await page.goto('/');
  await studio(page);
  await button(page,'Diseños').click();
  await page.locator('.attach input').nth(1).setInputFiles({
    name:'antigua.maisua', mimeType:'application/json',buffer:Buffer.from(JSON.stringify(sampleCopy(61))),
  });
  await expect(page.getByRole('status')).toContainText('Copia dividida en 2 partes');
  await expect(page.locator('.deck-cover')).toHaveCount(0);
  const files = [];
  for(let i=1;i<=2;i++){
    const downloading=page.waitForEvent('download');
    await button(page,'Descargar parte '+i+' de 2').click();
    const path = testInfo.outputPath('recuperada-'+i+'.maisua');
    await (await downloading).saveAs(path);
    files.push(path);
  }
  expect(JSON.parse(await readFile(files[0],'utf8')).slides).toHaveLength(60);
  expect(JSON.parse(await readFile(files[1],'utf8')).slides[0].notes).toBe('Nota 61');
  await page.locator('.attach input').first().setInputFiles(files[1]);
  await expect(page.locator('.artPaper')).toBeVisible();
});
