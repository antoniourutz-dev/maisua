import { test, expect, type Page } from '@playwright/test';
import { createTask, signed, type Task } from '../src/expedition/tasks';
import { extension } from '../src/expedition/extension';
import { skills, type Grade } from '../src/expedition/path';
const level = (grade: Grade) => (grade === 7 ? 'eso1' : 'lh' + grade);
const url = (grade: Grade) => '/?curso=' + level(grade) + '&modo=expedicion';
const key = (grade: Grade) =>
  grade === 7 ? 'maisua.learning.v1' : 'maisua.lh' + grade + '.learning.v1';
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
async function fits(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);
}
async function solution(page: Page, q: Task) {
  const tools = page.locator('.xp-controls');
  if (q.skill === 'line') {
    for (const n of q.solution) await button(page, signed(n)).click();
  } else if (q.skill === 'rail') {
    let delta = q.solution[0] - q.initial[0];
    while (delta !== 0) {
      const d = Math.sign(delta) * (Math.abs(delta) >= 60 ? 60 : q.step);
      await button(page, signed(d) + ' min').click();
      delta -= d;
    }
  } else {
    for (const [i, n] of q.solution.entries()) {
      const slider = tools.getByRole('slider').nth(i);
      await slider.press('Home');
      await slider.evaluate((node, n) => {
        const input = node as HTMLInputElement;
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
          input,
          String(n),
        );
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, n);
    }
  }
  await page.locator('.xp-action .primary').click();
}
for (const grade of [3, 4, 7] as const) {
  test(
    'Seis construcciones y razonamiento, sin cambiar los resultados del curso · ' + grade,
    async ({ page }) => {
      await page.setViewportSize({
        width: grade === 3 ? 390 : grade === 4 ? 820 : 1440,
        height: 910,
      });
      await page.goto('/?curso=' + level(grade));
      await page.locator('.xp-entry').click();
      await expect(page.locator('.xp-card')).toHaveCount(6);
      for (const [i, skill] of skills.entries()) {
        const q = createTask(grade, skill, 0, 'entry', 'es');
        await page.locator('.xp-card').nth(i).click();
        await expect(page.locator('.xp-problem h2')).toHaveText(q.prompt);
        await fits(page);
        if (skill === 'wheel') {
          await page.getByRole('slider').press('ArrowRight');
          await button(page, 'Simular 50 giros').click();
          await expect(page.locator('.xp-calc')).toContainText('/ 50');
        }
        await solution(page, q);
        await page.locator('.xp-option').nth(q.correct).click();
        await expect(page.locator('.xp-action h2')).toContainText('sin ayuda');
        await button(page, 'Ver estaciones').click();
      }
      await button(page, 'Ver informe').click();
      await expect(page.locator('.xp-report article')).toHaveCount(6);
      await fits(page);
      const stored = await page.evaluate(
        (name) => JSON.parse(localStorage.getItem(name)!),
        key(grade),
      );
      expect(Object.keys(stored.expedition)).toHaveLength(6);
      expect(stored.results).toEqual({});
      expect(stored.expedition.wheel.first).toBe(true);
    },
  );
}
test('Ruta de tres retos, aplicación escrita, recuerdo diferido y separación entre cursos', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date(2026, 11, 27, 12));
  await page.goto(url(7));
  await button(page, 'Empezar ruta').click();
  const first = createTask(7, 'line', 0, 'entry', 'es');
  await solution(page, first);
  await page.locator('.xp-option').nth(first.correct).click();
  await button(page, 'Continuar ruta').click();
  const transfer = createTask(7, 'line', 1, 'transfer', 'es');
  await solution(page, transfer);
  const input = page.locator('#xp-number');
  await input.fill(String(extension(transfer, transfer.solution, (s) => s).answer));
  await button(page, 'Comprobar respuesta').click();
  await expect(page.locator('.xp-action')).toContainText('2027-01-03');
  await button(page, 'Continuar ruta').click();
  await expect(page.locator('.xp-route')).toContainText('3 / 3');
  const last = createTask(7, 'share', 0, 'entry', 'es');
  await solution(page, last);
  await page.locator('.xp-option').nth(last.correct).click();
  await expect(page.locator('.xp-action')).toContainText('Ruta completa');
  await page.goto(url(4));
  await expect(page.locator('.xp-card').first()).toContainText('Punto de partida');
  await page.clock.setFixedTime(new Date(2027, 0, 3, 12));
  await page.goto(url(7));
  await expect(page.locator('.xp-suggest')).toContainText('Repaso espaciado');
  await button(page, 'Empezar ruta').click();
  const recall = createTask(7, 'line', 2, 'recall', 'es');
  await solution(page, recall);
  await input.fill('999');
  await button(page, 'Comprobar respuesta').click();
  await expect(page.locator('.xp-cue')).toBeVisible();
  await input.fill(String(extension(recall, recall.solution, (s) => s).answer));
  await button(page, 'Comprobar respuesta').click();
  await expect(page.locator('.xp-action h2')).toContainText('con apoyo');
  await button(page, 'Ver estaciones').click();
  await expect(page.locator('.xp-card').first()).toContainText('Paso a paso');
  await button(page, 'Ver informe').click();
  await expect(page.locator('.xp-report article').first().locator('dd')).toHaveText([
    'Sin ayuda',
    '2 / 3',
    '1 / 1',
    '0 / 1',
  ]);
});
test('Pistas y errores sobreviven a la recarga, el modelo nunca concede autonomía', async ({
  page,
}) => {
  await page.goto(url(3));
  await page.locator('.xp-card').first().click();
  await button(page, '-10').click();
  await button(page, 'Comprobar').click();
  await expect(page.locator('.xp-cue')).toBeVisible();
  await button(page, 'Pedir pista 1/2').click();
  await page.reload();
  await page.locator('.xp-card').first().click();
  await button(page, 'Pedir pista 2/2').click();
  await button(page, 'Ver un modelo resuelto').click();
  await button(page, 'Comprobar').click();
  const q = createTask(3, 'line', 0, 'entry', 'es');
  await page
    .locator('.xp-option')
    .nth((q.correct + 1) % 3)
    .click();
  await page.locator('.xp-option').nth(q.correct).click();
  await expect(page.locator('.xp-action h2')).toContainText('con apoyo');
  const state = await page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!).expedition.line,
    key(3),
  );
  expect(state.recent[0].support).toMatchObject({ errors: 2, hints: 3, issue: 'reason' });
  expect(state.independent).toBe(0);
  await button(page, 'Otro reto').click();
  await expect(page.locator('.xp-challenge small').first()).toContainText('Paso a paso');
});
test('Tableros en euskera, cambio de idioma sin perder jugadas y anchuras extremas', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto(url(7));
  await button(page, 'Euskara').click();
  await expect(page.locator('.xp-hero')).toContainText('Matematika espedizioa');
  for (const [i, skill] of skills.entries()) {
    await page.locator('.xp-card').nth(i).click();
    await expect(page.locator('.xp-problem h2')).toHaveText(
      createTask(7, skill, 0, 'entry', 'eu').prompt,
    );
    if (!i) {
      await button(page, '-5').click();
      await button(page, 'Castellano').click();
      await expect(page.locator('.xp-read output')).toContainText('1 /');
      await button(page, 'Euskara').click();
    }
    await fits(page);
    await button(page, 'Geltokiak').click();
  }
  await button(page, 'Ikusi txostena').click();
  await fits(page);
  await page.setViewportSize({ width: 2560, height: 1440 });
  await fits(page);
  await button(page, 'Geltokiak').click();
  await expect(page.locator('.xp-card')).toHaveCount(6);
  await fits(page);
});
test('Los temas de ESO abren la estación de la lección seleccionada', async ({ page }) => {
  await page.goto(url(7));
  await page.locator('.xp-card').last().click();
  await button(page, 'Consultar la lección').click();
  await expect(page.locator('.xp-entry')).toHaveCount(2);
  await page.locator('.xp-entry').last().click();
  await expect(page.locator('.xp-challenge h1')).toContainText('Probabilidad');
});
test('En la cuadrícula se puede construir con el puntero y corregir con teclado', async ({
  page,
}) => {
  await page.goto(url(4));
  await page.locator('.xp-card').nth(3).click();
  const board = page.locator('.xp-svg'),
    box = (await board.boundingBox())!;
  const q = createTask(4, 'plot', 0, 'entry', 'es');
  const [width, height] = q.solution;
  await board.click({
    position: {
      x: (box.width * (97 + (width - 1.5) * 21)) / 360,
      y: (box.height * (182 - (height - 0.5) * 21)) / 196,
    },
  });
  await page.getByRole('slider', { name: 'Base', exact: true }).press('ArrowRight');
  await button(page, 'Comprobar').click();
  await expect(page.locator('.xp-option')).toHaveCount(3);
});

test('Aula separa hoja y soluciones, valida totales y descarta recuentos al salir', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url(4));
  await button(page, 'Aula').click();
  await expect(page.locator('.xp-write')).toHaveCount(6);
  await fits(page);
  const first = await page.locator('.xp-item p').first().innerText();
  await page.locator('.xp-class select').selectOption('B');
  await expect(page.locator('.xp-item p').first()).not.toHaveText(first);
  await button(page, 'Soluciones').click();
  await expect(page.locator('.xp-write')).toHaveCount(0);
  await button(page, 'Grupo').click();
  const fields = page.locator('.xp-tally').first().locator('input');
  await fields.nth(0).fill('12');
  await fields.nth(1).fill('8');
  await fields.nth(2).fill('6');
  await expect(page.locator('.xp-cue')).toBeVisible();
  await fields.nth(2).fill('2');
  await expect(page.locator('.xp-rates').first()).toContainText('67 % (8/12)');
  await page.locator('.xp-class select').selectOption('C');
  await expect(fields.first()).toHaveValue('');
  await expect(page.locator('.xp-rates').first()).toContainText('67 % (8/12)');
  await fits(page);
  await button(page, 'Estaciones').click();
  await button(page, 'Aula').click();
  await button(page, 'Grupo').click();
  await expect(page.locator('.xp-rates').first()).not.toContainText('67 %');
});
