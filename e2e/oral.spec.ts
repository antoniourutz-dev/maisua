import { test, expect, type Page } from '@playwright/test';
import { encodeWav } from '../src/oral/record';
const model = Buffer.from(
  encodeWav(
    Float32Array.from({ length: 9600 }, (_, i) => Math.sin(i / 9) * 0.1),
    16000,
  ),
);
async function open(page: Page, lang: string) {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page
    .locator('.cover')
    .filter({ has: page.locator('h3', { hasText: lang }) })
    .first()
    .click();
  await expect(page.locator('.oral')).toBeVisible();
}
const btn = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).first();
async function mock(page: Page) {
  await page.route('**/api/oral/status', (r) => r.fulfill({ json: { enabled: true } }));
  await page.route('**/api/oral/listen/*', (r) => r.fulfill({ body: model, contentType: 'audio/wav' }));
}
async function microphone(page: Page, denied = false) {
  await page.evaluate((denied) => {
    Object.assign(window, { keepDevices: navigator.mediaDevices });
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {
      configurable: true,
      value: async () => {
        if (denied) throw new DOMException('Denied', 'NotAllowedError');
        const ctx = new AudioContext(),
          src = ctx.createOscillator(),
          dest = ctx.createMediaStreamDestination();
        src.connect(dest);
        src.start();
        await ctx.resume();
        Object.assign(window, { mockStream: dest.stream, mockSource: src });
        return dest.stream;
      },
    });
  }, denied);
}
async function mockReader(page: Page) {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class {} });
    Object.defineProperty(window, 'speechSynthesis', {
      value: {
        cancel() {},
        getVoices() {
          return [];
        },
        speak(a: SpeechSynthesisUtterance) {
          document.body.dataset.voice = a.lang;
          queueMicrotask(() => a.onend?.({} as SpeechSynthesisEvent));
        },
      },
    });
  });
}
test('Lectura en los ocho temas sin enviar grabaciones', async ({ page }) => {
  const played: string[] = [];
  await mockReader(page);
  page.on('request', (req) => {
    if (req.method() === 'POST') played.push(req.url());
  });
  for (const [lang, code] of [
    ['English', 'en-GB'],
    ['Français', 'fr-FR'],
  ]) {
    await open(page, lang);
    for (let i = 0; i < 4; i++) {
      await page.locator('nav[data-count] button').nth(i).click();
      await expect(page.locator('nav[data-count] button').nth(i)).toHaveAttribute(
        'aria-current',
        'page',
      );
      await expect(btn(page, 'Grabar mi voz')).toBeDisabled();
      await btn(page, 'Escuchar frase').click();
      await expect(btn(page, 'Grabar mi voz')).toBeEnabled();
      await expect(page.locator('body')).toHaveAttribute('data-voice', code);
      await btn(page, 'Escuchar el resumen').click();
      await page.locator('.readLine button').nth(1).click();
      await btn(page, 'Frase 2').click();
      await expect(btn(page, 'Grabar mi voz')).toBeDisabled();
    }
  }
  expect(played).toHaveLength(0);
});
test('Grabación temporal, envío manual y consejo por palabra', async ({ page, browserName }) => {
  test.skip(
    browserName === 'firefox' && process.env.MAISUA_NO_AUDIO === '1',
    'Firefox necesita salida de audio para ejecutar Web Audio en esta máquina.',
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await mock(page);
  let posts = 0,
    bytes = 0;
  await page.route('**/api/oral/assess/*', (route) => {
    posts++;
    bytes = route.request().postDataBuffer()?.length ?? 0;
    return route.fulfill({
      json: {
        accuracy: 80,
        fluency: 74,
        completeness: 100,
        score: 81,
        words: [{ word: 'bonjour', accuracy: 55, error: 'Mispronunciation' }],
      },
    });
  });
  await open(page, 'Français');
  await microphone(page, false);
  await expect(page.locator('.privacy')).toContainText('Azure');
  await btn(page, 'Escuchar frase').click();
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.recordMeter')).toBeVisible();
  await page.waitForTimeout(1250);
  await btn(page, 'Terminar').click();
  await expect(btn(page, 'Escuchar mi voz')).toBeVisible();
  expect(posts).toBe(0);
  await btn(page, 'Escuchar mi voz').click();
  await btn(page, 'Evaluar con Azure').click();
  await expect(page.locator('.speechFeedback')).toContainText('81 / 100');
  await expect(page.locator('.reviewSound')).toContainText('bonjour');
  expect(bytes).toBeGreaterThan(16044);
  expect(posts).toBe(1);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
  await btn(page, 'Borrar grabación').click();
  await expect(page.locator('.speechFeedback')).toHaveCount(0);
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.recordMeter')).toBeVisible();
  await page.locator('nav[data-count] button').nth(1).click();
  await expect
    .poll(() => page.evaluate(() => (window as any).mockStream.getTracks()[0].readyState))
    .toBe('ended');
  expect(posts).toBe(1);
});
test('Si no hay permiso, se puede seguir practicando', async ({ page }) => {
  await mockReader(page);
  await open(page, 'English');
  await microphone(page, true);

  await btn(page, 'Escuchar frase').click();
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.oral [role=alert]')).toContainText('permiso');
  await expect(btn(page, 'Volver a escuchar')).toBeEnabled();
});
test('El silencio se descarta sin generar una nota', async ({ page, browserName }) => {
  test.skip(
    browserName === 'firefox' && process.env.MAISUA_NO_AUDIO === '1',
    'Firefox necesita salida de audio para ejecutar Web Audio en esta máquina.',
  );

  await mock(page);
  await open(page, 'English');
  await microphone(page, false);
  await expect(page.locator('.privacy')).toContainText('Azure');
  await page.evaluate(() => {
    OscillatorNode.prototype.start = () => {};
  });
  await btn(page, 'Escuchar frase').click();
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.recordMeter')).toBeVisible();
  await page.waitForTimeout(1100);
  await btn(page, 'Terminar').click();
  await expect(page.locator('.oral [role=alert]')).toContainText('no se oye');
  await expect(btn(page, 'Evaluar con Azure')).toHaveCount(0);
});
