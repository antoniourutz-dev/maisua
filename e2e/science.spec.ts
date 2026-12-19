import { test, expect, type Page } from '@playwright/test';

async function openScience(page: Page) {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.cover').filter({ has: page.getByRole('heading', { name: 'Science', exact: true }) }).first().click();
}

test('Science practice at 390 px: hints, retry, shuffled display and canonical persistence', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openScience(page);
  await page.getByRole('tab', { name: /5\. (Practice|Guided Practice)/ }).click();
  const runner = page.getByRole('region', { name: 'Science reasoning practice' });
  await expect(runner.getByRole('heading', { name: /What is happening from minute/ })).toBeVisible();
  await expect(runner.getByRole('status')).toHaveCount(0);
  await runner.getByText('Understand the English').click();
  await expect(runner.getByText(/thermometer reading =/)).toBeVisible();
  await runner.getByRole('button', { name: 'The heater adds energy as water freezes.' }).click();
  await expect(runner.getByRole('status')).toContainText('Not quite.');
  await runner.getByRole('button', { name: 'Try again' }).click();
  await runner.getByRole('button', { name: 'The heater adds energy as ice melts.' }).click();
  await expect(runner.getByRole('status')).toContainText('Correct.');
  await expect(runner).toContainText('1/12 completed');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('maisua.learning.v1') || '{}').results['science/practice/science-t2-v1-melting-plateau']);
  expect(stored).toMatchObject({ picked: 0, hits: 1, attempts: 2 });
  await runner.getByLabel('Choose a topic').selectOption('sci-t3');
  await expect(runner.getByRole('heading', { name: /average speeds over the full 18 s/ })).toBeVisible();
  await expect(runner.getByLabel('Choose a question').locator('option')).toHaveCount(12);
  await runner.getByLabel('Choose a topic').selectOption('legacy');
  await expect(runner.getByRole('heading', { name: /INDEPENDENT variable/ })).toBeVisible();
  await openScience(page);
  await page.getByRole('tab', { name: /5\. (Practice|Guided Practice)/ }).click();
  await expect(runner).toContainText('1/12 completed');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});

test('Science labs: chart and data table agree and a new trial resets the prediction', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openScience(page);
  await page.getByRole('tab', { name: /1\. (Lessons|Full Lessons)/ }).click();
  await page.getByRole('button', { name: /Unit 2.*Matter/ }).click();
  const heat = page.getByRole('region', { name: 'Evidence lab · Follow the thermometer' });
  const reply = heat.getByRole('combobox');
  await expect(heat.getByRole('button', { name: 'Check the evidence' })).toBeDisabled();
  await heat.getByText('Read the same data as a table').click();
  await expect(heat.getByRole('row', { name: '2 0' })).toBeVisible();
  await reply.selectOption('0');
  await heat.getByRole('button', { name: 'Check the evidence' }).click();
  await expect(heat.getByRole('status')).toContainText('The data support your prediction.');
  await heat.getByRole('radio', { name: 'Sample B' }).check();
  await expect(heat.getByRole('status')).toHaveCount(0);
  await expect(heat.getByRole('row', { name: '2 20' })).toBeVisible();
  await page.getByRole('button', { name: /Unit 3.*Forces/ }).click();
  const travel = page.getByRole('region', { name: 'Evidence lab · The twenty-second trip' });
  await travel.getByText('Read the same data as a table').click();
  await expect(travel.getByRole('row', { name: '20 40 40' })).toBeVisible();
  await travel.getByRole('combobox').selectOption('2');
  await travel.getByRole('button', { name: 'Check the evidence' }).click();
  await expect(travel.getByRole('status')).toContainText('Both travel 40 m in 20 s');
  await travel.getByRole('radio', { name: 'Run 2' }).check();
  await expect(travel.getByRole('row', { name: '20 30 40' })).toBeVisible();
  await expect(travel.getByRole('button', { name: 'Check the evidence' })).toBeDisabled();
  await travel.getByRole('combobox').selectOption('1');
  await travel.getByRole('button', { name: 'Check the evidence' }).click();
  await expect(travel.getByRole('status')).toContainText('B has the higher average');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  await page.getByRole('button', { name: 'Practice this subject' }).click();
  await expect(page.getByLabel('Choose a topic')).toHaveValue('sci-t3');
});
