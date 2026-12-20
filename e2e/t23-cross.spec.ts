import { test, expect, type Page } from '@playwright/test';
import { bank } from '../src/utils/learning';
import { FINAL_EXAM_QUESTIONS } from '../src/data/finalExam';

const marker = (p: Page, n: number) => expect(p.getByRole('button', { name: n + ' puntos de dominio. Ver logros' })).toBeVisible();
const nav = (p: Page, name: RegExp) => p.getByRole('navigation', { name: 'Navegación principal' }).getByRole('button', { name }).click();
async function lesson(page: Page, title: string) {
  await nav(page, /Materias/);
  await page.locator('.cover').filter({ has: page.getByRole('heading', { name: title, exact: true }) }).first().click();
  const check = page.getByTestId('lesson-quick-check');
  await expect(check.locator('.grid button')).toHaveCount(4);
  return check;
}

test('la misma pregunta de lección y Repaso tiene un solo +10; reinicio y borrador conservados', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-20T12:00:00Z'));
  const subject = 'matematicas';
  const q = bank.find(q => q.subject === subject && q.key.startsWith('check/'))!;
  const draftId = FINAL_EXAM_QUESTIONS[0].id;
  await page.addInitScript((draftId) => {
    if (sessionStorage.getItem('cross-p0-fixture')) return;
    sessionStorage.setItem('cross-p0-fixture', '1');
    localStorage.setItem('lengua_1eso_progreso_v1', JSON.stringify({ points: 90 }));
    localStorage.setItem('maisua.learning.v1', JSON.stringify({
      optionHistoryVersion: 1, results: {}, recent: [], bookmarks: [], work: {},
      examDraft: { [draftId]: 1 }, examOptionSeed: 839, notes: { 'mat-t1': 'Nota ficticia de cruce' },
    }));
  }, draftId);
  await page.goto('/');
  const math = await lesson(page, 'Matemáticas');
  await expect(math.locator('h3')).toHaveText(q.prompt);
  await math.getByRole('button', { name: q.options[q.correctIndex], exact: true }).click();
  await marker(page, 10);
  await expect(math.locator('button:disabled')).toHaveCount(4);
  await expect((await lesson(page, 'Euskara')).locator('button:disabled')).toHaveCount(0);
  await marker(page, 10);

  // The actual lesson attempt schedules review for tomorrow. Move only this test's clock.
  await page.clock.setFixedTime(new Date('2026-12-22T12:00:00Z'));
  await page.reload();
  await marker(page, 10);
  await nav(page, /Repaso/);
  await page.locator('main select').first().selectOption(subject);
  await page.getByRole('button', { name: /Solo pendientes/ }).click();
  const review = page.locator('main .panel.stack').filter({ has: page.locator('.answers') });
  await expect(review.locator('h2')).toHaveText(q.prompt);
  await expect(review.locator('.answers button b')).toHaveText(['A', 'B', 'C', 'D']);
  const options = review.locator('.answers button');
  const index = await options.evaluateAll((items, correct) => items.findIndex((item) =>
    Array.from(item.childNodes).filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent).join('').trim() === correct,
  ), q.options[q.correctIndex]);
  expect(index).toBeGreaterThanOrEqual(0);
  await options.nth(index).click();
  await marker(page, 10);
  await expect((await lesson(page, 'English')).locator('button:disabled')).toHaveCount(0);
  await page.getByRole('button', { name: 'Mi cuaderno', exact: true }).click();
  await page.getByRole('button', { name: 'Mi informe', exact: true }).click();
  await expect(page.getByRole('heading', { name: '10 puntos de dominio' })).toBeVisible();
  await expect(page.getByText('Puntuación anterior del navegador: 90, no incluida en el dominio.')).toBeVisible();

  await page.getByRole('button', { name: '10 puntos de dominio. Ver logros', exact: true }).click();
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Reiniciar progreso', exact: true }).click();
  await marker(page, 0);
  await page.reload();
  await expect((await lesson(page, 'Matemáticas')).locator('button:disabled')).toHaveCount(0);
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem('maisua.learning.v1')!));
  expect(state.notes['mat-t1']).toBe('Nota ficticia de cruce');
  expect(state.examDraft[draftId]).toBe(1);
  expect(state.examOptionSeed).toBe(839);
});
