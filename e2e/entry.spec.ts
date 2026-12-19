import { expect, test } from '@playwright/test';

test('La primera visita móvil ofrece tema y catálogo sin desplazarse', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const start = page.getByRole('region', { name: 'Tu próxima actividad' });
  await expect(start.getByText('PRIMER PASO')).toBeVisible();
  for (const name of ['Empezar tema', 'Ver las 13 materias']) {
    const button = start.getByRole('button', { name });
    await expect(button).toBeInViewport({ ratio: 1 });
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await start.getByRole('button', { name: 'Ver las 13 materias' }).click();
  await expect(page.getByRole('heading', { name: 'Materias de 1.º de ESO' })).toBeVisible();
  await expect(page.getByText('13 de 13 materias')).toBeVisible();
  await page.getByRole('button', { name: 'Vistas recientemente' }).click();
  await expect(page.getByText('0 de 13 materias')).toBeVisible();
  await page.getByRole('button', { name: /Todavía no has abierto/ }).click();
  await page.getByRole('button', { name: 'Ciencias y tecnología', exact: true }).click();
  await expect(page.getByText('4 de 13 materias')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('Vuelve al tema exacto guardado y permite cambiar de materia con teclado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    if (!localStorage.getItem('maisua.learning.v1')) {
      localStorage.setItem('maisua.learning.v1', JSON.stringify({ recent: ['obsoleto', 'eus-t2'] }));
    }
  });
  await page.goto('/');
  const start = page.getByRole('region', { name: 'Tu próxima actividad' });
  await expect(start.getByText('ÚLTIMO TEMA ABIERTO')).toBeVisible();
  await expect(start.getByRole('heading')).toContainText(/deklin/i);
  await start.getByRole('button', { name: 'Retomar tema' }).click();
  await expect(page.locator('nav[data-count] button').nth(1)).toHaveAttribute('aria-current', 'page');
  const switcher = page.getByRole('button', { name: /Aldatu irakasgaia/ });
  await switcher.click();
  const picker = page.getByRole('dialog');
  await expect(picker).toBeVisible();
  await expect(picker.locator('button[aria-current]')).toContainText('Euskara');
  await page.keyboard.press('Escape');
  await expect(picker).toHaveCount(0);
  await expect(switcher).toBeFocused();
  await switcher.click();
  await picker.getByRole('button', { name: /Matemáticas/ }).click();
  await expect(page.getByRole('heading', { name: 'Matemáticas', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Maisua · Inicio' }).click();
  await expect(start.getByText('ÚLTIMO TEMA ABIERTO')).toBeVisible();
});

test('En escritorio el proyecto sigue accesible y la portada propone una actividad', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Empezar tema' })).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Ver las 13 materias' })).toBeInViewport();
  const feature = page.locator('.entry-feature');
  const title = await feature.getByRole('heading').innerText();
  await feature.getByRole('button', { name: 'Proyecto siguiente' }).click();
  await expect(feature.getByRole('heading')).not.toHaveText(title);
});

for (const lessonId of ['nat-t4', undefined, 'obsoleto']) {
  test(`La agenda distingue lección vinculada de sugerencia (${lessonId ?? 'sin enlace'})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript((lessonId) => {
      localStorage.setItem('euskadi_1eso_study_studio_v1', JSON.stringify({
        tasks: [{ id: 'agenda-prueba', title: 'Revisión de Natur', date: '2099-12-01',
          subjectId: 'natur-zientziak', done: false, ...(lessonId ? { lessonId } : {}) }],
      }));
    }, lessonId);
    await page.goto('/');
    const start = page.getByRole('region', { name: 'Tu próxima actividad' });
    await expect(start.getByText(lessonId === 'nat-t4' ? 'SEGÚN TU AGENDA' : 'TEMA SUGERIDO')).toBeVisible();
    await expect(start.getByRole('heading')).toContainText(lessonId === 'nat-t4' ? /ekosistem/i : /zelul/i);
    await start.getByRole('button', { name: 'Empezar tema' }).click();
    await expect(page.locator('nav[data-count] button').nth(lessonId === 'nat-t4' ? 3 : 0)).toHaveAttribute('aria-current', 'page');
  });
}
