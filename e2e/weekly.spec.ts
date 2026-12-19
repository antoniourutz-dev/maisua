import { expect, test } from '@playwright/test';

const enabled = process.env.VITE_MAISUA_WEEKLY_CHALLENGE === 'true';

test('Reto vivo: visibilidad según configuración', async ({ page }) => {
  await page.goto('/');
  const title = page.getByRole('heading', { name: /Reto de la semana/ });
  if (enabled) await expect(title).toBeVisible();
  else await expect(title).toHaveCount(0);
});

test('Reto vivo: cinco respuestas, error, recarga, reintento y semana siguiente', async ({ page }) => {
  test.skip(!enabled, 'Prueba manual del prototipo habilitado en local');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.setFixedTime(new Date('2026-12-21T11:00:00Z'));
  const foreign: string[] = [];
  page.on('request', (req) => { if (!req.url().startsWith('http://127.0.0.1:4176/')) foreign.push(req.url()); });
  await page.goto('/');
  let card = page.getByRole('region', { name: /Reto de la semana/ });
  await expect(card).toContainText('0/5 respondidas');
  await card.getByRole('button', { name: 'Empezar reto' }).click();
  await card.getByRole('button', { name: 'naiz', exact: true }).click();
  await expect(card.getByRole('status')).toContainText('La respuesta correcta es: gara');
  await page.reload();
  await expect(card).toContainText('1/5 respondidas');
  await card.getByRole('button', { name: 'Abrir reto' }).click();
  for (const [i, correct] of ['Jatorria (NONDIK)', 'Gasteizen', 'etxetik / ikastolara', 'zaizkio'].entries()) {
    await card.getByRole('button', { name: correct, exact: true }).click();
    await expect(card.getByRole('status')).toContainText('Acertaste.');
    await card.getByRole('button', { name: i === 3 ? 'Ver resumen' : 'Siguiente ejercicio' }).click();
  }
  await expect(card).toContainText('5/5 respondidas');
  await expect(card).toContainText('Aciertos a la primera: 4/5');
  await card.getByRole('button', { name: 'Volver a practicar los fallos' }).click();
  await card.getByRole('button', { name: 'gara', exact: true }).click();
  await card.getByRole('button', { name: 'Ver resumen' }).click();
  await expect(card).toContainText('Aciertos a la primera: 4/5');
  await expect(card).toContainText('Ya has acertado los cinco.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.clock.setFixedTime(new Date('2026-12-27T23:00:00Z'));
  await page.reload();
  card = page.getByRole('region', { name: /Reto de la semana/ });
  await expect(card).toContainText('Natur Zientziak');
  await expect(card).toContainText('0/5 respondidas');
  expect(foreign).toEqual([]);
});
