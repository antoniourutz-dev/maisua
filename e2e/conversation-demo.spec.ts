import { test, expect, type Page } from '@playwright/test';

async function open(page: Page, language: string) {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.cover').filter({ has: page.locator('h3', { hasText: language }) }).first().click();
  return page.getByRole('region', { name: 'Conversar', exact: true });
}

const enabled = process.env.MAISUA_CONVERSATION_DEMO === '1';

test('La conversación simulada no aparece en la compilación normal', async ({ page }) => {
  test.skip(enabled, 'Esta comprobación requiere compilar sin la opción de la demo.');
  const demo = await open(page, 'English');
  await expect(page.locator('.oral')).toBeVisible();
  await expect(demo).toHaveCount(0);
});

for (const [language, answers, mobile] of [
  ['English', [/looking for a book/, /thank you for your help/], false],
  ['Français', [/Une baguette/, /Bonne journée/], true],
] as const) {
  test(`${language}: dos turnos, subtítulos y final sin abrir micrófono ni acceder a servicios`, async ({ page }) => {
    test.skip(!enabled, 'Compilar y probar con MAISUA_CONVERSATION_DEMO=1.');
    if (mobile) await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {
        configurable: true,
        value: () => { document.body.dataset.microphoneAccess = 'attempt'; throw new Error('No microphone'); },
      });
    });
    const external: string[] = [];
    await page.route('**/*', (route) => {
      if (!route.request().url().startsWith('http://127.0.0.1:4176/')) {
        external.push(route.request().url());
        return route.abort();
      }
      return route.continue();
    });
    const sockets: string[] = [];
    page.on('websocket', (socket) => sockets.push(socket.url()));
    const demo = await open(page, language);
    await expect(page.locator('.oral')).toBeVisible();
    await expect(demo).toContainText('No se abre el micrófono');
    const before = external.length;
    await demo.getByRole('button', { name: 'Empezar diálogo' }).click();
    await expect(demo.getByRole('timer')).toContainText(/^(4:00|3:59)$/);
    const captions = demo.getByRole('checkbox', { name: 'Mostrar subtítulos' });
    await captions.uncheck();
    await expect(demo.getByRole('button', { name: answers[0] })).toBeDisabled();
    await captions.check();
    await demo.getByRole('button', { name: answers[0] }).click();
    await expect(demo.getByRole('heading', { name: 'Turno 2 de 2' })).toBeVisible();
    await demo.getByRole('button', { name: answers[1] }).click();
    await expect(demo.getByRole('status')).toContainText('Diálogo completado');
    await expect(page.locator('body')).not.toHaveAttribute('data-microphone-access', 'attempt');
    expect(external.slice(before)).toEqual([]);
    expect(sockets).toEqual([]);
  });
}

test('El diálogo caduca y se puede reiniciar tras un fallo simulado', async ({ page }) => {
  test.skip(!enabled, 'Compilar y probar con MAISUA_CONVERSATION_DEMO=1.');
  const demo = await open(page, 'English');
  await page.clock.install();
  await demo.getByRole('button', { name: 'Empezar diálogo' }).click();
  await page.clock.fastForward(240_500);
  await expect(demo.getByRole('status')).toContainText('cuatro minutos');
  await demo.getByRole('button', { name: 'Volver a empezar' }).click();
  await demo.getByText('Casos de prueba simulados').click();
  await demo.getByRole('button', { name: 'Fallo de conexión' }).click();
  await expect(demo.getByRole('status')).toContainText('fallo de conexión');
  await expect(demo.getByRole('button', { name: 'Volver a empezar' })).toBeEnabled();
});
