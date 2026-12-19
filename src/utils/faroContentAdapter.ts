import { faroRouteContent as c, faroExperimentRow, evaluateFaroChoice, evaluateFaroMeasure, type FaroLocale, type FaroScale } from '../data/faroRouteContent';
import type { FaroRouteCopy } from '../components/FaroRoutePrototype';
import type { MeasureDraft } from './faroRoute';

export function routeContentFor(language:FaroLocale):FaroRouteCopy {
  const measureTask = (which:'check'|'review') => {
    const item = c[which];
    return {
      prompt:item.prompt[language],
      reasons:item.reasoning.options.map(o=>({id:o.id,label:o.label[language]})),
      reasonLabel:item.reasoning.prompt[language],
      evaluate:(draft:MeasureDraft)=>{
        const result=evaluateFaroMeasure(item,draft.raw,draft.unit,draft.reason);
        return result?{...result,feedback:result.feedback[language],reasonFeedback:result.reasonFeedback[language]}:undefined;
      },
    };
  };
  return {
    objective:c.promise[language],
    experiment:c.experiment.intro[language]+' '+c.experiment.worked[language],
    game:c.game.map(item=>({
      prompt:item.prompt[language],
      hint:c.experiment.worked[language],
      options:item.options.map(o=>o.label[language]),
      explain:(i)=>{
        const r=evaluateFaroChoice(item,item.options[i]?.id);
        return {correct:r?.correct??false,message:r?.feedback[language]??''};
      },
    })),
    check:measureTask('check'),
    review:measureTask('review'),
    project:c.project.intro[language],
    measure:(scale,mapCm)=>{
      const row=faroExperimentRow(scale as FaroScale,mapCm);
      return {metres:row.realM,kilometres:row.realM/1000};
    },
  };
}
