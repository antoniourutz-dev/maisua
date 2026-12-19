import { test, expect } from '@playwright/test';
import { routeContentFor } from '../src/utils/faroContentAdapter';
import { FARO_ROUTE_KEY, initialFaro } from '../src/utils/faroRoute';

for (const stage of ['check','review'] as const) for (const language of ['es','eu'] as const) {
  test(`${stage} · ${language}: bloquear medida, recargar, justificar y enfocar devolución`, async ({page})=>{
    const basque = language === 'eu';
    const old = {choice:0,correct:false,day:'2026-12-19',lockedBeforeReason:true};
    const sample = stage==='check'
      ? basque?{raw:'75',unit:'cm',equivalent:false}:{raw:'0,075',unit:'m',equivalent:true}
      : basque?{raw:'0.08',unit:'m',equivalent:true}:{raw:'8',unit:'cm',equivalent:false};
    await page.setViewportSize({width:320,height:568});
    await page.clock.setFixedTime(new Date('2026-12-20T12:00:00Z'));
    await page.addInitScript(({key, seed, language})=>{
      if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(seed));
      if(!localStorage.getItem('maisua.learning.v1')) localStorage.setItem('maisua.learning.v1',JSON.stringify({language}));
    }, {key:FARO_ROUTE_KEY,seed:{...initialFaro(),started:true,stage,first:stage==='review'?old:undefined},language});
    const task=routeContentFor(language)[stage];
    const cta=page.getByRole('button',{name:basque?'Jarraitu':'Continuar',exact:true});
    const lock=page.getByRole('button',{name:basque?'Berretsi neurria eta unitatea':'Confirmar medida y unidad'});
    const number=page.getByRole('textbox',{name:basque?'Neurria':'Medida',exact:true});
    const unit=page.getByRole('combobox',{name:basque?'Unitatea':'Unidad',exact:true});
    const feedback=page.getByRole('status');
    await page.goto('/?prototype=faro');
    await cta.press('Enter');
    await expect(page.getByRole('radio')).toHaveCount(0);
    for(const choice of task.reasons) await expect(page.getByText(choice.label,{exact:true})).toHaveCount(0);
    await expect(feedback).toHaveCount(0);
    await lock.press('Enter');
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('radio')).toHaveCount(0);
    await number.fill(sample.raw);
    await unit.selectOption(sample.unit);
    await lock.press('Enter');
    const heading=page.getByRole('heading',{name:basque?/Neurria erregistratuta/:/Medida registrada/});
    await expect(heading).toBeFocused();
    await expect(page.getByRole('radio')).toHaveCount(3);
    await expect(feedback).toHaveCount(0);
    await page.reload();
    await cta.press('Enter');
    await expect(heading).toBeFocused();
    await expect(number).toBeDisabled();
    await expect(number).toHaveValue(sample.raw);
    await expect(unit).toBeDisabled();
    await expect(unit).toHaveValue(sample.unit);
    const reason=task.reasons[stage==='review'?1:0];
    await page.getByRole('radio',{name:reason.label,exact:true}).press('Space');
    await page.getByRole('button',{name:basque?'Egiaztatu':'Comprobar',exact:true}).press('Enter');
    await expect(feedback).toBeFocused();
    if(sample.equivalent) await expect(feedback).toContainText(basque?'Distantzia baliokidea da':'La distancia es equivalente');
    else await expect(feedback).not.toContainText(basque?'Distantzia baliokidea da':'La distancia es equivalente');
    const state=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),FARO_ROUTE_KEY);
    if(stage==='review') expect(state.first).toEqual(old);
    expect(state[stage==='check'?'first':'review']).toMatchObject({
      lockedBeforeReason:true,measure:{raw:sample.raw,unit:sample.unit,reason:reason.id},
      correct:stage==='review'&&!basque,
    });
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}
