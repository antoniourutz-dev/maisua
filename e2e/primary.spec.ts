import { test, expect, type Page } from '@playwright/test';

const btn = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const grade = (page: Page, name: string) =>
  page.locator('.course-strip a').filter({ hasText: name }).click();
const nav = (page: Page, name: string) =>
  page.locator('.mast nav button').filter({ hasText: name }).click();
async function fits(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
    .toBeLessThanOrEqual(0);
}
for (const width of [320, 390, 820, 1440, 2560]) {
  test('Selector y material bilingüe de Primaria · ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 800 ? 740 : 1000 });
    await page.goto('/');
    await grade(page, '4.º Primaria');
    await expect(page.locator('.lh-hero h1')).toContainText('aforo');
    await expect(page.locator('.lh-grid .lh-area')).toHaveCount(8);
    await fits(page);
    await btn(page, 'Euskara').click();
    await expect(page.locator('.lh-hero h1')).toContainText('Estadioko');
    await btn(page, 'Hasi').click();
    await expect(page.locator('.lh-reader blockquote')).toContainText('Partida');
    await fits(page);
    await page.locator('.lh-reader .primary').click();
    await expect(page.locator('.lh-quiz h1')).toContainText('ehunekora');
    await fits(page);
    await nav(page, 'Arloak');
    await page.locator('.lh-area').filter({ hasText: 'English' }).click();
    await expect(page.locator('.lh-rowcard')).toHaveCount(12);
    await btn(page, '2. hiruhilekoa').click();
    await expect(page.locator('.lh-rowcard')).toHaveCount(4);
    await fits(page);
    await grade(page, 'DBH 1');
    await expect(page.getByRole('region', { name: 'Tu próxima actividad' })).toBeVisible();
  });
}
test('El progreso, la nota, la agenda y la presentación se recuperan solo en su curso', async ({
  page,
}) => {
  await page.goto('/?curso=lh3');
  await btn(page, 'Empezar').click();
  await page.locator('textarea').fill('Mi ejemplo de centenas');
  await btn(page, 'Repasar mañana').click();
  await btn(page, 'Ver en agenda').click();
  await btn(page, 'Abrir tema').click();
  await expect(page.locator('textarea')).toHaveValue('Mi ejemplo de centenas');
  await page.locator('.lh-reader .primary').click();
  await page
    .locator('.lh-options button')
    .filter({ hasText: /^[ABC]60$/ })
    .first()
    .click();
  await expect(page.locator('.lh-tip')).toContainText('¡Bien hecho!');
  await btn(page, 'Siguiente').click();
  await btn(page, 'Una pista').click();
  await page.locator('.lh-options button').filter({ hasText: '507' }).click();
  await btn(page, 'Siguiente').click();
  for (const n of ['308', '380', '803', '830']) await btn(page, n).click();
  await btn(page, 'Comprobar').click();
  await btn(page, 'Ver resultado').click();
  await expect(page.locator('.lh-quiz h1')).toContainText('3 / 3');
  await expect(page.locator('.score')).toHaveText('2');
  await btn(page, 'Continuar').click();
  await btn(page, 'Crear presentación').click();
  await expect(page.getByLabel('Nombre del diseño')).toHaveValue('El contador de la biblioteca');
  await btn(page, 'Volver a mis diseños').click();
  await grade(page, '4.º Primaria');
  await expect(page.locator('.score')).toHaveText('0');
  await nav(page, 'Mi taller');
  await expect(page.locator('.workshop')).toContainText('0 tareas pendientes');
  await expect(page.locator('.workshop')).toContainText('0 diseños');
  await grade(page, '3.º Primaria');
  await page.reload();
  await expect(page.locator('.score')).toHaveText('2');
  await btn(page, 'Mi cuaderno').first().click();
  await expect(page.locator('main')).toContainText('Mi ejemplo de centenas');
  await nav(page, 'Mi taller');
  await expect(page.locator('.workshop')).toContainText('1 diseño');
  await expect(page.locator('.workshop')).toContainText('1 tarea pendiente');
});
test('Error en cuarto, repaso, informe y tarjeta. Sin cruce con tercero', async ({ page }) => {
  await page.goto('/?curso=lh4');
  await btn(page, 'Empezar').click();
  await page.locator('.lh-reader .primary').click();
  await page.locator('.lh-options button').filter({ hasText: '3 900' }).click();
  await nav(page, 'Repaso');
  await expect(page.locator('.lh-rowcard')).toHaveCount(1);
  await btn(page, 'Estudiar con tarjetas').click();
  await btn(page, 'Crear tarjetas con mis errores (1)').click();
  await expect(page.locator('.agenda-item')).toHaveCount(1);
  await nav(page, 'Repaso');
  await btn(page, 'Empezar repaso').click();
  await page.locator('.lh-options button').filter({ hasText: '3 800' }).click();
  await expect(page.locator('.lh-tip')).toContainText('¡Bien hecho!');
  await btn(page, 'Mi informe').click();
  await expect(page.locator('.lh-stat').first()).toContainText('0 errores pendientes');
  await expect(page.locator('.score')).toHaveText('0');
  await grade(page, '3.º Primaria');
  await nav(page, 'Repaso');
  await expect(page.locator('.lh-rowcard')).toHaveCount(0);
});
test('Proyectos, fracciones, ritmo y orientación a 390 px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?curso=lh4');
  await nav(page, 'Proyectos');
  await page.locator('.lh-area').first().click();
  await expect(page.locator('.lh-rowcard')).toHaveCount(3);
  await page.locator('textarea').fill('Mi cadena de Urdaibai');
  for (const box of await page.getByRole('checkbox').all()) await box.check();
  await page.reload();
  await expect(page.getByRole('status')).toContainText('Revisión personal terminada');
  await nav(page, 'Juegos');
  await page.locator('.lh-area').filter({ hasText: 'Mosaico' }).click();
  await btn(page, '4').click();
  for (let i = 1; i <= 3; i++) await btn(page, 'Parte ' + i).click();
  await expect(page.locator('output')).toHaveText('3 / 4 = 3/4');
  await fits(page);
  await nav(page, 'Juegos');
  await page.locator('.lh-area').filter({ hasText: 'Crea tu ritmo' }).click();
  await btn(page, 'Escuchar').click();
  await btn(page, 'Parar').click();
  await nav(page, 'Juegos');
  await page.locator('.lh-area').filter({ hasText: 'Rumbo al faro' }).click();
  for (let i = 0; i < 4; i++) await btn(page, '→ Este').click();
  for (let i = 0; i < 4; i++) await btn(page, '↑ Norte').click();
  await expect(page.locator('main')).toContainText('¡Reto conseguido!');
  await fits(page);
});
test('Inglés de Primaria permite grabar y descartar en local sin envío', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => {
    if (r.method() === 'POST' || r.url().includes('supabase.co')) requests.push(r.url());
  });
  await page.goto('/?curso=lh3');
  await page.locator('.lh-area').filter({ hasText: 'English' }).click();
  await page.locator('.lh-rowcard').first().click();
  await page.evaluate(() => {
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {
      value: async () => {
        const context = new AudioContext(),
          tone = context.createOscillator(),
          dest = context.createMediaStreamDestination();
        tone.connect(dest);
        tone.start();
        await context.resume();
        return dest.stream;
      },
    });
  });
  await btn(page, 'Grabarme').click();
  await page.getByRole('button', { name: 'Terminar · 1 s' }).click();
  await expect(page.locator('audio')).toHaveAttribute('src', /^blob:/);
  await btn(page, 'Borrar mi voz').click();
  await expect(page.locator('audio')).toHaveCount(0);
  expect(requests).toEqual([]);
});
test('La pizarra en borrador se separa entre 3.º, 4.º y ESO', async ({ page }) => {
  await page.goto('/?curso=lh3');
  const openBoard = async () => {
    await nav(page, 'Mi taller');
    await page.locator('.bench button').filter({ hasText: 'Pizarra' }).click();
    return page.getByLabel('Título de tu pizarra');
  };
  const field = await openBoard();
  await field.fill('Solo de tercero');
  await nav(page, 'Materias');
  await grade(page, '4.º Primaria');
  await expect(await openBoard()).toHaveValue('');
  await grade(page, '1.º ESO');
  await expect(await openBoard()).toHaveValue('');
  await grade(page, '3.º Primaria');
  await expect(await openBoard()).toHaveValue('Solo de tercero');
});
test('Un reto sin pistas registra el resultado cuando se responde la última pregunta', async ({
  page,
}) => {
  await page.goto('/?curso=lh3');
  await nav(page, 'Repaso');
  await btn(page, '1.º trimestre').click();
  for (let i = 0; i < 14; i++) {
    await expect(page.locator('.lh-quiz small')).toContainText(i + 1 + '/14');
    await expect(btn(page, 'Una pista')).toHaveCount(0);
    if (await page.locator('.lh-options').count())
      await page.locator('.lh-options button').first().click();
    else {
      const choices = page.locator('.lh-quiz .lh-row button');
      const n = await choices.count();
      for (let k = 0; k < n; k++) await choices.first().click();
      await btn(page, 'Comprobar').click();
    }
    await btn(page, i === 13 ? 'Ver resultado' : 'Siguiente').click();
  }
  const result = (await page.locator('.lh-quiz h1').innerText()).split(' / ')[0];
  await btn(page, 'Mi informe').click();
  await page.reload();
  await expect(page.locator('.lh-report')).toContainText(result + '/14');
});
