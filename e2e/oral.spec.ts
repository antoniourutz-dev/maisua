import { test, expect, type Page } from '@playwright/test';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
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

  await mockReader(page);
  await open(page, 'English');
  await microphone(page, false);
  await btn(page, 'Práctica libre').click();
  await page.evaluate(() => {
    OscillatorNode.prototype.start = () => {};
  });
  await btn(page, 'Escuchar frase').click();
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.recordMeter')).toBeVisible();
  await page.waitForTimeout(1100);
  await btn(page, 'Terminar').click();
  await expect(page.locator('.oral [role=alert]')).toContainText('No se ha reconocido voz');
  await expect(page.locator('.speechFeedback')).toHaveCount(0);
});
const endpoint = '**/functions/v1/maisua-voz-piloto';
const allowOnline = (page: Page) =>
  page.getByRole('checkbox', { name: 'Quiero enviar mi voz para corregir la pronunciación' });
async function online(page: Page) {
  await btn(page, 'Repite y corrige').click();
  test.skip(!(await allowOnline(page).count()), 'Necesita configuración de voz');
  await allowOnline(page).check();
}
const reference = 'The weather is nice today.';
const result = {
  recognizedText: 'The weather is nice.',
  scores: { pronScore: 69.8, accuracy: 72, fluency: 97, completeness: 60 },
  words: [
    { word: 'the', accuracy: 100, errorType: 'None' },
    { word: 'weather', accuracy: 59, errorType: 'Mispronunciation' },
    { word: 'is', accuracy: 85, errorType: 'None' },
    { word: 'very', accuracy: 67, errorType: 'Insertion' },
    { word: 'nice', accuracy: 70, errorType: 'None' },
    { word: 'today', accuracy: 0, errorType: 'Omission' },
  ],
};

async function start(page: Page, lang = 'English') {
  await mockReader(page);
  await open(page, lang);
  await microphone(page);
}
async function record(page: Page) {
  await btn(page, 'Escuchar frase').click();
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.recordMeter')).toBeVisible();
  // Headless WebKit's audio clock can lag behind wall time.
  await page.waitForFunction(() => (window as any).mockSource.context.currentTime >= 2);
}
async function fits(page: Page, width: number) {
  await page.setViewportSize({ width, height: 844 });
  // Wait for font loading and the layout switch after resizing the viewport.
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(async () => {
    const sizes = await page.evaluate(() => {
      const card = document.querySelector('.oral')!;
      return [document.documentElement.scrollWidth, card.scrollWidth - card.clientWidth];
    });
    expect(sizes[0]).toBeLessThanOrEqual(width);
    expect(sizes[1]).toBeLessThanOrEqual(1);
  }).toPass({ timeout: 2000 });
}
test.describe('Micrófono y corrección', () => {
  test.skip(
    ({ browserName }) => browserName === 'firefox' && process.env.MAISUA_NO_AUDIO === '1',
    'Este equipo no tiene salida de audio en Firefox.',
  );
  test('Práctica libre, borrado y cambio de tema sin subir audio', async ({ page }) => {
    let calls = 0;
    await page.route(endpoint, (route) => {
      calls++;
      return route.abort();
    });
    await start(page, 'Français');
    await btn(page, 'Práctica libre').click();
    await record(page);
    await btn(page, 'Terminar').click();
    await expect(btn(page, 'Escuchar mi voz')).toBeVisible();
    await btn(page, 'Escuchar mi voz').click();
    await btn(page, 'Borrar grabación').click();
    await expect(btn(page, 'Escuchar mi voz')).toHaveCount(0);
    await btn(page, 'Grabar mi voz').click();
    await expect(page.locator('.recordMeter')).toBeVisible();
    await page.locator('nav[data-count] button').nth(1).click();
    await expect
      .poll(() => page.evaluate(() => (window as any).mockStream.getTracks()[0].readyState))
      .toBe('ended');
    expect(calls).toBe(0);
  });

  test('El aviso precede al micrófono y el permiso no se conserva al salir del modo', async ({ page }) => {
    let requests = 0;
    await page.route(endpoint, (route) => {
      requests++;
      return route.abort();
    });
    await start(page);
    await expect(btn(page, 'Práctica libre')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.privacy')).toContainText('Tu grabación no se envía');
    await btn(page, 'Repite y corrige').click();
    test.skip(!(await allowOnline(page).count()), 'Necesita configuración de voz');
    await btn(page, 'Escuchar frase').click();
    const notice = page.locator('.voicePrivacy');
    await expect(notice).toContainText('Microsoft Azure Speech a través de Supabase');
    await expect(notice).toContainText('30 segundos');
    await expect(allowOnline(page)).not.toBeChecked();
    await expect(btn(page, 'Grabar mi voz')).toBeDisabled();
    expect(await page.evaluate(() => (window as any).mockStream)).toBeUndefined();
    await fits(page, 320);
    await allowOnline(page).focus();
    await page.keyboard.press('Space');
    await expect(btn(page, 'Grabar mi voz')).toBeEnabled();
    await btn(page, 'Grabar mi voz').click();
    await expect(page.locator('.recordMeter')).toBeVisible();
    await btn(page, 'Cancelar').click();
    await expect(page.locator('.recordMeter')).toHaveCount(0);
    await allowOnline(page).uncheck();
    await expect(btn(page, 'Grabar mi voz')).toBeDisabled();
    await allowOnline(page).check();
    await btn(page, 'Práctica libre').click();
    await btn(page, 'Repite y corrige').click();
    await expect(allowOnline(page)).not.toBeChecked();
    await btn(page, 'Euskara').click();
    await expect(notice).toContainText('Grabatu aurretik: lineako zuzenketa');
    await expect(btn(page, 'Grabatu nire ahotsa')).toBeDisabled();
    await fits(page, 390);
    await fits(page, 820);
    await page.locator('nav[data-count] button').nth(1).click();
    await expect(btn(page, 'Praktika librea')).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    await open(page, 'English');
    await expect(btn(page, 'Praktika librea')).toHaveAttribute('aria-pressed', 'true');
    expect(requests).toBe(0);
  });

  test('Una única petición WAV con margen final, etiquetas, colores y resultados bilingües', async ({
    page,
  }) => {
    let calls = 0,
      payload: FormData | undefined;
    let headersMatch = false;
    // WebKit omits file bytes from Playwright's intercepted postDataBuffer.
    // Read the real multipart body on loopback instead, with no external requests.
    const receiver = createServer(async (req, res) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Headers', 'authorization, apikey, content-type');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      if (req.method === 'OPTIONS') return res.end();
      calls++;
      const h = req.headers;
      headersMatch =
        !!h.apikey && h.authorization === 'Bearer ' + h.apikey && req.method === 'POST';
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(chunk);
      payload = await new Response(Buffer.concat(chunks), {
        headers: { 'Content-Type': h['content-type']! },
      }).formData();
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(result));
    });
    await new Promise<void>((resolve) => receiver.listen(0, '127.0.0.1', resolve));
    const port = (receiver.address() as AddressInfo).port;
    try {
      await page.addInitScript((port) => {
        const create = URL.createObjectURL;
        URL.createObjectURL = (blob) => {
          if (blob instanceof Blob && blob.type === 'audio/wav') {
            void blob.arrayBuffer().then(async (bytes) => {
              const hash = await crypto.subtle.digest('SHA-256', bytes);
              document.body.dataset.playback = btoa(String.fromCharCode(...new Uint8Array(hash)));
            });
          }
          return create(blob);
        };
        const original = window.fetch;
        window.fetch = (input, init) =>
          typeof input === 'string' && input.endsWith('/functions/v1/maisua-voz-piloto')
            ? original('http://127.0.0.1:' + port + '/voice', init)
            : original(input, init);
      }, port);
      await page.setViewportSize({ width: 390, height: 844 });
      await start(page);
      await btn(page, 'Repite y corrige').click();
      if (!(await allowOnline(page).count())) {
        await expect(page.locator('.oral')).toContainText('aún no está disponible');
        await expect(btn(page, 'Grabar mi voz')).toHaveCount(0);
        expect(calls).toBe(0);
        return;
      }
      await allowOnline(page).check();
      await record(page);
      const stop = Date.now();
      await btn(page, 'Terminar').click();
      await expect(page.locator('.oral')).toContainText('Un segundo');
      await expect(page.locator('.speechFeedback')).toContainText('69,8 / 100');
      expect(Date.now() - stop).toBeGreaterThanOrEqual(950);
      expect(calls).toBe(1);
      expect(headersMatch).toBeTruthy();
      expect(payload?.get('referenceText')).toBe(reference);
      expect(payload?.get('language')).toBe('en-GB');
      const wav = payload!.get('audio') as File;
      expect(wav.type).toBe('audio/wav');
      const bytes = Buffer.from(await wav.arrayBuffer());
      expect(bytes.length).toBeGreaterThan(32044);
      expect(bytes.readUInt32LE(24)).toBe(16000);
      expect(bytes.readUInt16LE(22)).toBe(1);
      await expect(page.locator('.speechFeedback')).toContainText(result.recognizedText);
      await expect(page.locator('.speechWords .high').first()).toContainText('the');
      await expect(page.locator('.speechWords .medium').first()).toContainText('Añadida');
      await expect(page.locator('.speechWords .low').first()).toContainText(
        'Revisa la pronunciación',
      );
      await expect(page.locator('.speechWords .low').last()).toContainText('Omitida');
      await page.locator('.speechWords .low').first().click();
      await btn(page, 'Escuchar mi voz').click();
      await expect(page.locator('body')).toHaveAttribute(
        'data-playback',
        createHash('sha256').update(bytes).digest('base64'),
      );
      await btn(page, 'Detener mi voz').click();
      await btn(page, 'Escuchar modelo').click();
      await expect(btn(page, 'Escuchar mi voz')).toBeEnabled();
      await page.getByText('¿Cómo se calcula la nota?').click();
      await expect(page.locator('.scoreGuide li').first()).toHaveText('Completitud 60 × 60 %');
      await expect(page.locator('.speechFeedback .oralHint')).toContainText('«today»');
      await fits(page, 320);
      await fits(page, 390);
      await fits(page, 820);
      await btn(page, 'Euskara').click();
      await expect(page.locator('.speechWords .low').last()).toContainText('Esan gabe');
      await expect(page.locator('.oral')).toContainText('Errepikatu eta zuzendu');
      await fits(page, 390);
      await fits(page, 820);
      await btn(page, 'Entzun nire ahotsa').click();
      await expect(btn(page, 'Gelditu nire ahotsa')).toBeVisible();
      await btn(page, 'Ezabatu grabazioa').click();
      await expect(page.locator('.speechFeedback .take')).toHaveCount(0);
      await expect(page.locator('.scoreLine h4 b')).toContainText('69,8 / 100');
      expect(calls).toBe(1);
      await btn(page, 'Saiatu berriro').click();
      await expect(page.locator('.recordMeter')).toBeVisible();
      await btn(page, 'Amaitu').click();
      await btn(page, 'Utzi').click();
      await page.waitForTimeout(1100);
      expect(calls).toBe(1);
    } finally {
      receiver.close();
      receiver.closeAllConnections();
    }
  });

  test('Una nueva frase detiene la reproducción y descarta la toma corregida', async ({ page }) => {
    let calls = 0;
    await page.route(endpoint, (route) => {
      calls++;
      return route.fulfill({ json: result });
    });
    await start(page);
    await online(page);
    await record(page);
    await btn(page, 'Terminar').click();
    await btn(page, 'Escuchar mi voz').click();
    await expect(btn(page, 'Detener mi voz')).toBeVisible();
    await btn(page, 'Frase 2').click();
    await expect(page.locator('.take, .speechFeedback')).toHaveCount(0);
    await btn(page, 'Frase 1').click();
    await expect(page.locator('.take, .speechFeedback')).toHaveCount(0);
    await expect(btn(page, 'Grabar mi voz')).toBeDisabled();
    expect(calls).toBe(1);
  });

  test('Francés, errores recuperables y sin reintentos automáticos', async ({ page }) => {
    const codes = [422, 429, 0, 502, 200, 200];
    const messages = [
      'No se ha reconocido voz',
      'Espera unos segundos',
      'Comprueba tu conexión',
      'Espera unos segundos',
      'mostrar la corrección',
      'No se ha reconocido voz',
    ];
    let calls = 0;
    await page.route(endpoint, async (route) => {
      const req = route.request();
      const data = await new Response(new Uint8Array(req.postDataBuffer()!), {
        headers: { 'Content-Type': req.headers()['content-type'] },
      }).formData();
      expect(data.get('language')).toBe('fr-FR');
      expect(data.get('referenceText')).toBe('Bonjour, comment ça va ?');
      const status = codes[calls++];
      if (!status) return route.abort();
      if (calls === codes.length) {
        return route.fulfill({
          status,
          json: {
            recognizedText: '.',
            scores: { pronScore: 0, accuracy: 0, fluency: 0, completeness: 0 },
            words: ['Bonjour', 'comment', 'ça', 'va'].map((word) => ({
              word,
              accuracy: 0,
              errorType: 'Omission',
            })),
          },
        });
      }
      await route.fulfill({ status, json: { error: 'no_recognition' } });
    });
    await start(page, 'Français');
    await online(page);
    await btn(page, 'Escuchar frase').click();
    for (const [i, msg] of messages.entries()) {
      await btn(page, 'Grabar mi voz').click();
      await expect(page.locator('.recordMeter')).toBeVisible();
      await page.waitForFunction(() => (window as any).mockSource.context.currentTime >= 1.5);
      await btn(page, 'Terminar').click();
      await expect(page.locator('.oral [role="alert"]')).toContainText(msg);
      await expect(btn(page, 'Grabar mi voz')).toBeEnabled();
      await expect(page.locator('.speechFeedback')).toHaveCount(0);
      expect(calls).toBe(i + 1);
    }
  });
});

test('Retos bilingües de comprensión con pista, segundo intento y sin enviar audio', async ({
  page,
}) => {
  let calls = 0;
  await page.route(endpoint, (route) => {
    calls++;
    return route.abort();
  });
  await mockReader(page);
  await open(page, 'English');
  await btn(page, 'Reto de lectura').click();
  await expect(btn(page, 'Grabar mi voz')).toBeEnabled();
  await expect(page.locator('.oralPhrase')).toContainText('My brother usually walks');
  await btn(page, 'On foot').click();
  await expect(page.locator('.oralQuiz')).toContainText('today he is taking the bus');
  await btn(page, 'By bus').click();
  await expect(page.locator('.oralQuiz')).toContainText('¡Bien!');
  await expect(page.locator('.oralQuiz')).toContainText('0 / 4');
  await btn(page, 'Frase 2').click();
  await btn(page, 'Friday').click();
  await btn(page, 'Euskara').click();
  await expect(page.locator('.oralQuiz')).toContainText('Lehen saiakeran asmatutakoak · 1 / 4');
  await fits(page, 320);
  await fits(page, 390);
  await fits(page, 820);
  await btn(page, 'Esaldia 1').click();
  await expect(btn(page, 'By bus')).toBeDisabled();
  await btn(page, 'Castellano').click();
  await open(page, 'Français');
  await btn(page, 'Reto de lectura').click();
  await btn(page, 'Treize ans').click();
  await expect(page.locator('.oralQuiz')).toContainText('1 / 4');
  expect(calls).toBe(0);
});

test('Un 100 en todo ofrece la prueba de omisión sin sumar otro ejercicio ni reenviar la voz', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName === 'firefox' && process.env.MAISUA_NO_AUDIO === '1',
    'Sin salida de sonido',
  );
  const perfect = {
    recognizedText: reference,
    scores: { pronScore: 100, accuracy: 100, fluency: 100, completeness: 100 },
    words: 'the weather is nice today'
      .split(' ')
      .map((word) => ({ word, accuracy: 100, errorType: 'None' })),
  };
  let calls = 0;
  await page.route(endpoint, async (route) => {
    calls++;
    await route.fulfill({ json: perfect });
  });
  await start(page);
  await online(page);
  await record(page);
  await btn(page, 'Terminar').click();
  await expect(page.locator('.scoreLine h4 b')).toHaveText('100 / 100');
  await expect(page.locator('.oralNotice')).toContainText('esta lectura');
  await fits(page, 390);
  await page.locator('.oralNotice').getByText('Comprobar la corrección').click();
  await expect(page.locator('.oralPhrase')).toHaveText('The weather is nice.');
  await expect(page.locator('.speechFeedback')).toHaveCount(0);
  expect(calls).toBe(1);
  await btn(page, 'Grabar mi voz').click();
  await expect(page.locator('.recordMeter')).toBeVisible();
  await page.waitForFunction(() => (window as any).mockSource.context.currentTime >= 2);
  await btn(page, 'Terminar').click();
  await expect(page.locator('.oralNotice')).toContainText('no es fiable');
  await expect(btn(page, 'Escuchar mi voz')).toBeEnabled();
  await btn(page, 'Volver al ejercicio').click();
  await expect(page.locator('.oral footer')).toContainText('1 de 5');
  await expect(page.locator('.speechFeedback')).toHaveCount(0);
  expect(calls).toBe(2);
});

test('Modelos neuronales bajo demanda, velocidad local, caché y alternativa del dispositivo', async ({
  page,
}) => {
  const calls: string[] = [];
  await mockReader(page);
  await page.route(endpoint + '?model=*', async (route) => {
    const req = route.request();
    expect(req.method()).toBe('GET');
    calls.push(req.url());
    if (calls.length > 1) return route.fulfill({ status: 429, json: { error: 'busy' } });
    return route.fulfill({ status: 200, contentType: 'audio/mpeg', body: Buffer.from([1, 2, 3]) });
  });
  await page.addInitScript(() => {
    const realPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (!this.src.startsWith('blob:')) return realPlay.call(this);
      document.body.dataset.speed = String(this.playbackRate);
      queueMicrotask(() => this.dispatchEvent(new Event('ended')));
      return Promise.resolve();
    };
  });
  await open(page, 'English');
  test.skip(!(await page.locator('.voiceModel select').count()), 'Necesita configuración de voz');
  await page.locator('.voiceModel select').selectOption('azure');
  expect(calls.length).toBe(0);
  await btn(page, 'Escuchar frase').click();
  await expect(btn(page, 'Grabar mi voz')).toBeEnabled();
  await expect(page.locator('body')).toHaveAttribute('data-speed', '1');
  expect(calls).toHaveLength(1);
  expect(calls[0]).toMatch(/\?model=[0-9a-f]{16}$/);
  await page.locator('.oralSlow').click();
  await btn(page, 'Volver a escuchar').click();
  await expect(page.locator('body')).toHaveAttribute('data-speed', '0.72');
  expect(calls).toHaveLength(1);
  await btn(page, 'Frase 2').click();
  await btn(page, 'Escuchar frase').click();
  await expect(page.locator('.oralModel')).toContainText('Voz neuronal no disponible');
  await expect(page.locator('body')).toHaveAttribute('data-voice', 'en-GB');
  await expect(btn(page, 'Grabar mi voz')).toBeEnabled();
  expect(calls).toHaveLength(2);
});

test('Sonidos por palabra en dos idiomas de interfaz y sin nuevas llamadas', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName === 'firefox' && process.env.MAISUA_NO_AUDIO === '1',
    'Sin salida de sonido',
  );
  let calls = 0;
  await page.route(endpoint, (route) => {
    calls++;
    return route.fulfill({
      json: {
        ...result,
        words: result.words.map((w, i) => ({
          ...w,
          phonemes: i === 0 ? [90, 100] : i === 1 ? [80, 21, 74, 89] : undefined,
        })),
      },
    });
  });
  await start(page);
  await online(page);
  await record(page);
  await btn(page, 'Terminar').click();
  const lab = page.locator('.soundLab');
  await expect(lab).toContainText('Practica el sonido 2');
  await expect(lab.locator('li.low')).toContainText('21');
  await expect(page.locator('.scoreLine h4 b')).toContainText('69,8');
  await fits(page, 320);
  await lab.getByRole('button', { name: 'the', exact: true }).click();
  await expect(lab.locator('li')).toHaveCount(2);
  await btn(page, 'Euskara').click();
  await expect(lab).toContainText('Soinuen laborategia');
  await fits(page, 390);
  await fits(page, 820);
  expect(calls).toBe(1);
});
