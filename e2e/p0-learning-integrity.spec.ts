import { test, expect, type Page } from '@playwright/test';
import { bank } from '../src/utils/learning';

async function openSubject(page: Page, title: string) {
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.cover').filter({ has: page.getByRole('heading', { name: title, exact: true }) }).first().click();
  const check = page.getByTestId('lesson-quick-check');
  await expect(check.locator('.grid button')).toHaveCount(4);
  return check;
}

test('la comprobación de Matemáticas no marca otras materias incluso al recargar', async ({ page }) => {
  const subject = 'matematicas';
  const first = bank.find(q => q.subject === subject && q.key.startsWith('check/'))!;
  await page.addInitScript(() => {
    if (sessionStorage.getItem('old-check-test')) return;
    sessionStorage.setItem('old-check-test', '1');
    localStorage.setItem('maisua.learning.v1', JSON.stringify({
      optionHistoryVersion: 1, results: { 'check/undefined': { picked: 0, hits: 19, attempts: 19, streak: 7, due: '2027-01-30' } },
      notes: { 'mat-t1': 'nota conservada' }, recent: [], bookmarks: [], work: {},
    }));
  });
  await page.goto('/');
  const math = await openSubject(page, 'Matemáticas');
  await math.getByRole('button', { name: first.options[first.correctIndex], exact: true }).click();
  for (const [title, count] of [['Euskara eta Literatura', 0], ['Natur Zientziak · Biologia eta Geologia', 0], ['English (1º ESO)', 0]] as const) {
    await expect((await openSubject(page, title)).locator('button:disabled')).toHaveCount(count);
  }
  await page.reload();
  await expect((await openSubject(page, 'Matemáticas')).locator('button:disabled')).toHaveCount(4);
  await expect((await openSubject(page, 'Natur Zientziak · Biologia eta Geologia')).locator('button:disabled')).toHaveCount(0);
  const old = await page.evaluate(() => JSON.parse(localStorage.getItem('maisua.learning.v1')!));
  expect(old.legacyQuickChecks['check/undefined'].attempts).toBe(19);
  expect(old.notes['mat-t1']).toBe('nota conservada');
});

test('Repaso imprime las letras visuales: pulsar siempre B no supera 4/15 en Lengua', async ({ page }) => {
  await page.goto('/');
  await page.locator('.mast nav').getByRole('button', { name: 'Repaso', exact: true }).click();
  await page.getByLabel('Materia').selectOption('lengua');
  await page.getByLabel('Duración').selectOption('15');
  await page.getByRole('button', { name: /Empezar sesión/ }).click();
  let hits = 0;
  let slots = [0, 0, 0, 0];
  for (let i = 0; i < 15; i++) {
    const buttons = page.locator('.answers button');
    await expect(buttons.locator('b')).toHaveText(['A', 'B', 'C', 'D']);
    await buttons.nth(1).click();
    const flags = await buttons.evaluateAll(items => items.map(el => el.classList.contains('correct')));
    slots[flags.indexOf(true)]++;
    hits += Number(flags[1]);
    await page.getByRole('button', { name: i === 14 ? 'Ver resultado' : 'Siguiente' }).click();
  }
  expect(hits).toBeLessThanOrEqual(4);
  expect(slots.sort()).toEqual([3, 4, 4, 4]);
  await expect(page.getByRole('heading', { name: hits + ' de 15 aciertos' })).toBeVisible();
});
