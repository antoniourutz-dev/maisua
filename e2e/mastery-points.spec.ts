import { test, expect, type Page } from '@playwright/test';
import { bank } from '../src/utils/learning';
import { FINAL_EXAM_QUESTIONS } from '../src/data/finalExam';

const points = (p: Page, n: number) => expect(p.getByRole('button', { name: n + ' puntos de dominio. Ver logros' })).toBeVisible();
const nav = (p: Page, name: RegExp) => p.getByRole('navigation', { name: 'Navegación principal' }).getByRole('button', { name }).click();

async function openNatur(p: Page) {
  await nav(p, /Materias/);
  await p.locator('.cover').filter({ has: p.getByRole('heading', { name: 'Natur Zientziak', exact: true }) }).first().click();
}

test('visitas y laboratorio 0, ayuda 0, primer intento +10, sin repetir; histórico separado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    if (sessionStorage.getItem('mastery-fixture')) return;
    sessionStorage.setItem('mastery-fixture', '1');
    localStorage.setItem('lengua_1eso_progreso_v1', JSON.stringify({ points: 140 }));
    localStorage.setItem('euskadi_1eso_asignaturas_v1', JSON.stringify({ points: 20 }));
    localStorage.setItem('maisua.learning.v1', JSON.stringify({
      recent: [], bookmarks: [], results: {}, notes: { 'nat-t1': 'Nota de prueba' }, work: {},
      optionHistoryVersion: 1,
    }));
  });
  await page.goto('/');
  await openNatur(page);
  await points(page, 0);
  await page.getByRole('tab', { name: /3\. Lab/ }).click();
  await points(page, 0);
  const practice = page.getByRole('tab', { name: /5\. Praktika/ });
  await practice.click();
  const cases = bank.filter((q) => q.key.startsWith('natur-zientziak/practice/'));
  const currentQuestion = async () => {
    const titles = await page.locator('h2').allTextContents();
    return cases.find(q => titles.includes(q.prompt))!;
  };
  const first = await currentQuestion();
  expect(first).toBeDefined();
  await page.locator('main button').filter({hasText: /Pista|Argibide/i}).first().click();
  await page.getByRole('button', { name: first.options[first.correctIndex], exact: true }).click();
  await points(page, 0);
  await page.getByLabel('Ariketa aukeratu').selectOption('1');
  const second = await currentQuestion();
  expect(second).toBeDefined();
  expect(second.key).not.toBe(first.key);
  await page.getByRole('button', { name: second.options[second.correctIndex], exact: true }).click();
  await points(page, 10);
  await page.reload();
  await points(page, 10);
  await openNatur(page);
  await practice.click();
  await page.getByLabel('Ariketa aukeratu').selectOption('1');
  await page.getByRole('button', { name: second.options[second.correctIndex], exact: true }).click();
  await points(page, 10);
  await page.getByRole('button', { name: 'Mi cuaderno', exact: true }).click();
  await page.getByRole('button', { name: 'Mi informe', exact: true }).click();
  await expect(page.getByRole('heading', { name: '10 puntos de dominio' })).toBeVisible();
  await expect(page.getByText('1 aciertos a la primera sin ayuda · 1 con ayuda (0 puntos).')).toBeVisible();
  await expect(page.getByText('Puntuación anterior del navegador: 160, no incluida en el dominio.')).toBeVisible();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('maisua.learning.v1')!).notes['nat-t1'])).toBe('Nota de prueba');
});

test('entregar 7/28 conserva la nota y deja el marcador en cero', async ({ page }) => {
  await page.goto('/');
  await page.locator('button.cover').filter({ hasText: 'Lengua Castellana' }).click();
  await page.getByRole('button', { name: /Simulacro · 28 preguntas/ }).first().click();
  const items = page.getByTestId('exam-question');
  await expect(items).toHaveCount(28);
  for (const [i, q] of FINAL_EXAM_QUESTIONS.entries()) {
    await items.nth(i).getByRole('group').getByRole('button', {
      name: q.options[(q.correctIndex + (i < 7 ? 0 : 1)) % q.options.length], exact: true,
    }).click();
  }
  await page.getByRole('button', { name: 'Entregar examen y ver mi nota' }).click();
  await expect(page.getByText(/Has acertado 7 de 28 preguntas/)).toBeVisible();
  await points(page, 0);
});

test('Repaso y Trivial suman por preguntas, no por abrir ni por bonificación', async ({ page }) => {
  await page.addInitScript(() => {
    let seed = 391;
    Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  });
  await page.goto('/');
  await nav(page, /Repaso/);
  await page.locator('main select').first().selectOption('lengua');
  await page.getByRole('button', { name: /Empezar sesión/ }).click();
  await points(page, 0);
  const review = page.locator('main .panel.stack').filter({ has: page.locator('.answers') });
  const title = await review.locator('h2').innerText();
  const q = bank.find(q => q.subject === 'lengua' && q.prompt === title)!;
  await review.locator('.answers button').filter({ hasText: q.options[q.correctIndex] }).click();
  await points(page, 10);
  await nav(page, /Juegos/);
  await page.getByLabel('Materia de los juegos').selectOption('euskara');
  await page.getByRole('button', { name: /Practicar sin límite/ }).click();
  await points(page, 10);
  const game = page.locator('.quiz-match');
  const gameTitle = await game.locator('h2').innerText();
  const items = bank.filter(q => q.subject === 'euskara' && q.prompt === gameTitle);
  const q2 = items.find(candidate => bank.filter(item => item.key === candidate.key).length === 1)!;
  expect(q2).toBeDefined();
  await game.locator('.answers button').filter({ hasText: q2.options[q2.correctIndex] }).click();
  await points(page, 20);
});
