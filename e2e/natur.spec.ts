import { test, expect, type Page } from '@playwright/test';

async function openNatur(page: Page) {
  await page.goto('/');
  await page.locator('.mast nav button').filter({ hasText: 'Materias' }).click();
  await page.locator('.cover').filter({has: page.locator('h3', {hasText: 'Natur Zientziak'})}).first().click();
}

test('Natur: en móvil se elige tema, se responde y se recupera el ejercicio resuelto', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await openNatur(page);
  await page.getByRole('tab', {name:/5\. Praktika/}).click();
  await expect(page.getByRole('heading', {name:/Irudi bateko eskala-barrak/})).toBeVisible();
  await page.getByRole('button',{name:'80 µm',exact:true}).click();
  await expect(page.getByText('20 µm-ko lau zati daude', {exact:false})).toBeVisible();
  const group = page.getByLabel('Praktika aukeratu');
  await group.selectOption('nat-t4');
  const question = page.getByLabel('Ariketa aukeratu');
  await expect(question.locator('option')).toHaveCount(20);
  await question.selectOption('19');
  await expect(page.getByRole('heading',{name:/Hesitutako eremua hasieran/})).toBeVisible();
  expect(await page.evaluate(()=>document.body.scrollWidth)).toBeLessThanOrEqual(391);
  await group.selectOption('legacy');
  await expect(question).toHaveCount(0);
  await page.reload();
  await openNatur(page);
  await page.getByRole('tab', {name:/5\. Praktika/}).click();
  await expect(page.getByLabel('Ariketa aukeratu').locator('option', {hasText:'1. ariketa · eginda'})).toHaveCount(1);
});

test('Natur: el modelo oculta la explicación hasta la respuesta y cambia al añadir sequía', async ({page})=>{
  await openNatur(page);
  await page.getByRole('tab', {name:/1\. Ikasgai/}).click();
  await page.getByRole('button', {name:/4\. Atala Ekosistemak/}).click();
  const model = page.getByRole('region',{name:'Elika-sarea: egin aurreikuspena'});
  const predict = model.getByLabel('Epe laburrean, zein ondorio babesten dute emandako datuek?');
  const reveal = model.getByRole('button',{name:'Azalpena ikusi'});
  await expect(reveal).toBeDisabled();
  await predict.selectOption('igoera');
  await reveal.click();
  await expect(model.getByRole('status')).toContainText('Ereduarekin bat dator.');
  await model.getByRole('radio',{name:/lehorteak/}).check();
  await expect(model.getByRole('status')).toHaveCount(0);
  await expect(reveal).toBeDisabled();
  await predict.selectOption('zalantza');
  await reveal.click();
  await expect(model.getByRole('status')).toContainText('Ez dakigu bi eraginetatik zein den handiagoa.');
});
