import { test, expect, type Page } from '@playwright/test';
import { FINAL_EXAM_QUESTIONS } from '../src/data/finalExam';

async function openExam(page: Page) {
  await page.locator('button.cover').filter({ hasText: 'Lengua Castellana' }).click();
  await page.getByRole('button', { name: /Simulacro · 28 preguntas/ }).first().click();
  await expect(page.getByTestId('exam-question')).toHaveCount(28);
}

test('simulacro: responder siempre B ya no aprueba y el reparto mostrado es equilibrado', async ({ page }) => {
  await page.goto('/');
  await openExam(page);
  const items = page.getByTestId('exam-question');
  const hitsBySlot = [0, 0, 0, 0];
  for (const [i, q] of FINAL_EXAM_QUESTIONS.entries()) {
    const choices = items.nth(i).getByRole('group').getByRole('button');
    const shown = await choices.allTextContents();
    hitsBySlot[shown.indexOf(q.options[q.correctIndex])]++;
    await choices.nth(1).click();
  }
  expect(hitsBySlot).toEqual([7, 7, 7, 7]);
  await page.getByRole('button', { name: 'Entregar examen y ver mi nota' }).click();
  await expect(page.getByText('Resultado del simulacro')).toBeVisible();
  await expect(page.getByText('Insuficiente', { exact: true })).toBeVisible();
  await expect(page.getByText(/Has acertado 7 de 28 preguntas/)).toBeVisible();
});

test('historial previo rotulado y borrador posterior conserva la respuesta y su orden al recargar', async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem('assessment-fixture')) return;
    sessionStorage.setItem('assessment-fixture', '1');
    localStorage.setItem('lengua_1eso_progreso_v1', JSON.stringify({
      bestExam: { gradeOver10: 6.07, score: 17, total: 28, completedAt: 1760000000000, byUnit: {} },
    }));
  });
  await page.goto('/');
  await openExam(page);
  await page.getByText('Intentos anteriores a la corrección (1)').click();
  await expect(page.getByText(/17\/28 · 6\.07\/10/)).toBeVisible();
  const first = page.getByTestId('exam-question').first().getByRole('group').getByRole('button');
  const q = FINAL_EXAM_QUESTIONS[0];
  const options = await first.allTextContents();
  await first.getByText(q.options[q.correctIndex], { exact: true }).click();
  await expect.poll(async () => page.evaluate((id) => {
    const s = JSON.parse(localStorage.getItem('maisua.learning.v1')!);
    return [s.examDraft[id], typeof s.examOptionSeed];
  }, q.id)).toEqual([q.correctIndex, 'number']);
  await page.reload();
  await openExam(page);
  expect(await first.allTextContents()).toEqual(options);
  await expect(first.filter({ hasText: q.options[q.correctIndex] })).toHaveAttribute('aria-pressed', 'true');
});
