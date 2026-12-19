import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Compass, MapPin } from 'lucide-react';
import type { FaroStage, FaroState, Attempt } from '../utils/faroRoute';
import { FARO_STAGES, canReviewFaro, emptyMeasure, type MeasureDraft } from '../utils/faroRoute';
import { FARO_SCALES, type FaroScale } from '../data/faroRouteContent';
import './faro-route-prototype.css';

export type FaroQuestion = { prompt: string; options: readonly string[]; explain: (choice: number) => { correct: boolean; message: string }; hint?: string };
type FaroMeasure = {
  prompt:string; reasons:readonly {id:string; label:string}[]; reasonLabel:string;
  evaluate:(answer:MeasureDraft)=>{valueCorrect:boolean;reasonCorrect:boolean;feedback:string;reasonFeedback:string}|undefined;
};
export type FaroRouteCopy = {
  objective: string;
  experiment: string;
  game: readonly FaroQuestion[];
  check: FaroMeasure;
  project: string;
  review: FaroMeasure;
  measure: (scale: number, mapCm: number) => { metres: number; kilometres: number };
};
const es = {
  home:'Hoy', title:'Rumbo al faro', route:'Matemáticas · Escala',
  experiment:'Explora la escala', game:'Practica con ayuda', check:'Comprueba sin ayuda',
  project:'Aplica en el faro', review:'Repasa con un caso nuevo', scale:'Escala del mapa',
  map:'En el mapa', ground:'Distancia real', lengths:[1,2,3,4,5], next:'Siguiente paso',
  hint:'Ver pista', good:'Bien razonado.', wrong:'Vamos a revisar el razonamiento.',
  tryAgain:'Volver a probar', verify:'Comprobar', current:'Tu evidencia',
  first:'Primer intento sin ayuda', reviewEvidence:'Repaso posterior', pending:'Aún no realizado',
  correct:'Resuelto', revise:'Por reforzar', openDraft:'Retomar borrador', createDraft:'Abrir el proyecto del faro',
  notGrade:'Se guarda en este navegador. No es una nota oficial ni se envía al centro.',
  whenReview:'El repaso con otro caso estará disponible al día siguiente.',
  later:'Probar otro día', how:'Práctica: puedes consultar una pista y reintentar.',
  noHelp:'Una única respuesta inicial, sin pista. Después verás la explicación.',
  number:'Medida', unit:'Unidad', choose:'Elige…', reasoning:'Razonamiento', valueUnit:'Medida y unidad', invalid:'Introduce un número, una unidad y una justificación.',
  backProject:'Volver al proyecto', helpCount:'Rondas completadas',
} as const;
const eu: Record<Exclude<keyof typeof es,'lengths'>,string> & {lengths:readonly number[]} = {
  home:'Gaur', title:'Itsasargirantz', route:'Matematika · Eskala',
  experiment:'Aztertu eskala', game:'Praktikatu laguntzarekin', check:'Egiaztatu laguntzarik gabe',
  project:'Aplikatu itsasargiaren proiektuan', review:'Errepasatu beste kasu batekin', scale:'Maparen eskala',
  map:'Mapan', ground:'Benetako distantzia', lengths:[1,2,3,4,5], next:'Hurrengo urratsa',
  hint:'Ikusi pista', good:'Ongi arrazoituta.', wrong:'Berrikus dezagun arrazoibidea.',
  tryAgain:'Saiatu berriro', verify:'Egiaztatu', current:'Zure ikaskuntzaren ebidentzia',
  first:'Lehen saiakera laguntzarik gabe', reviewEvidence:'Ondorengo errepasoa', pending:'Oraindik egin gabe',
  correct:'Eginda', revise:'Sendotzeko', openDraft:'Jarraitu zirriborroarekin', createDraft:'Ireki itsasargiaren proiektua',
  notGrade:'Arakatzaile honetan gordetzen da. Ez da nota ofiziala eta ez da ikastetxera bidaltzen.',
  whenReview:'Beste kasu bateko errepasoa hurrengo egunean egongo da eskuragarri.',
  later:'Beste egun batean probatu', how:'Praktika: pista ikusi eta berriro saia zaitezke.',
  noHelp:'Hasierako erantzun bakarra, pistarik gabe. Ondoren azalpena ikusiko duzu.',
  number:'Neurria', unit:'Unitatea', choose:'Aukeratu…', reasoning:'Arrazoibidea', valueUnit:'Neurria eta unitatea', invalid:'Idatzi zenbaki bat eta aukeratu unitatea eta arrazoia.',
  backProject:'Itzuli proiektura', helpCount:'Amaitutako txandak',
};
export function faroStepLabel(step:FaroStage, language:'es'|'eu') { return (language==='eu'?eu:es)[step]; }
const scales = FARO_SCALES;
const setLabel=(n:number)=>'1 : '+String(n).replace(/(\d{2})(\d{3})$/,'$1 $2');

export function FaroRoutePrototype({route, update, content, day, language, hasDraft, onHome, onProject}: {
  route:FaroState; update:(next:FaroState)=>void; content:FaroRouteCopy; day:string;
  language:'es'|'eu'; hasDraft:boolean; onHome:()=>void; onProject:()=>void;
}) {
  const t = language==='eu'?eu:es;
  const title = useRef<HTMLHeadingElement>(null);
  const step = route.stage;
  const [invalid, setInvalid] = useState(false);
  useEffect(() => { title.current?.focus(); }, [step, route.game.index]);
  const change = (patch:Partial<FaroState>) => update({...route,...patch,started:true});
  const move = (stage:FaroStage) => change({stage});
  const gameIndex = Math.min(route.game.index, content.game.length-1);
  const question = step==='game' ? content.game[gameIndex] : undefined;
  const measuredStep = step==='check'||step==='review' ? step : undefined;
  const task = measuredStep ? content[measuredStep] : undefined;
  const fields = measuredStep ? route.measurement?.[measuredStep] ?? emptyMeasure() : emptyMeasure();
  const setFields = (patch:Partial<MeasureDraft>) => {
    if (!measuredStep) return;
    setInvalid(false);
    change({measurement:{...route.measurement,[measuredStep]:{...fields,...patch}}});
  };
  const answered = step==='game' ? route.game.last : step==='check' ? route.first : route.review;
  const submit=(choice:number)=>{
    if (!question || answered) return;
    const {correct}=question.explain(choice);
    const attempt:Attempt={choice,correct,day};
    if(step==='game') change({game:{...route.game,last:attempt}});

  };
  const submitMeasure = () => {
    if(!measuredStep||!task||answered) return;
    const result=task.evaluate(fields);
    if(!result){setInvalid(true);return;}
    const attempt={choice:task.reasons.findIndex(r=>r.id===fields.reason),correct:result.valueCorrect&&result.reasonCorrect,day,measure:fields};
    change(measuredStep==='check'?{first:attempt}:{review:attempt});
  };
  const measureFeedback=answered?.measure && task ? task.evaluate(answered.measure) : undefined;
  const formatted = new Intl.NumberFormat(language,{maximumFractionDigits:3});
  const measure = content.measure(route.scale,route.mapCm);
  const summary=(attempt?:Attempt)=>attempt ? attempt.correct?t.correct:t.revise : t.pending;
  return <section className="faro-frame" lang={language} aria-labelledby="faro-heading">
    <div className="faro-head">
      <button className="faro-back" onClick={onHome}><ArrowLeft size={17} aria-hidden />{t.home}</button>
      <span>{t.route}</span>
    </div>
    <div className="faro-grid">
      <article className="faro-card">
        <p className="faro-kicker"><Compass size={17} aria-hidden /> {t.title} · {FARO_STAGES.indexOf(step)+1}/{FARO_STAGES.length}</p>
        <h1 id="faro-heading" tabIndex={-1} ref={title}>{t[step]}</h1>
        {step==='experiment' && <>
          <p>{content.objective}</p><p>{content.experiment}</p>
          <div className="faro-inputs">
            <label>{t.scale}<select aria-label={t.scale} value={route.scale} onChange={(e)=>change({scale:Number(e.target.value)})}>{scales.map((n:FaroScale)=><option key={n} value={n}>{setLabel(n)}</option>)}</select></label>
            <label>{t.map}<select aria-label={t.map} value={route.mapCm} onChange={(e)=>change({mapCm:Number(e.target.value)})}>{t.lengths.map(n=><option key={n} value={n}>{n} cm</option>)}</select></label>
          </div>
          <figure className="faro-map">
            <div className="faro-map-line" style={{width: (route.mapCm / 5 * 100) + '%'}} aria-hidden="true"><MapPin size={18} /></div>
            <figcaption className="faro-distance" role="status">
              <strong>{route.mapCm} cm → {formatted.format(measure.kilometres)} km</strong><span>{t.ground}</span>
            </figcaption>
          </figure>
          <table className="faro-table">
            <caption className="sr-only">{t.ground}</caption>
            <thead><tr><th scope="col">{t.scale}</th><th scope="col">{t.map}</th><th scope="col">{t.ground}</th></tr></thead>
            <tbody><tr><td>{setLabel(route.scale)}</td><td>{route.mapCm} cm</td><td>{formatted.format(measure.metres)} m</td></tr></tbody>
          </table>
          <button className="faro-primary" onClick={()=>move('game')}>{t.next}<ArrowRight size={17} aria-hidden /></button>
        </>}
        {question && <>
          <p>{step==='game'?t.how:t.noHelp}</p>
          {step==='game' && <p>{t.helpCount}: {route.game.completed}/{content.game.length}</p>}
          <fieldset className="faro-choices">
            <legend>{question.prompt}</legend>
            {step==='game' && question.hint && <details><summary>{t.hint}</summary><p>{question.hint}</p></details>}
            {question.options.map((option,i)=><button key={i} disabled={!!answered} onClick={()=>submit(i)}>{option}</button>)}
          </fieldset>
          {answered && <div role="status" className="faro-feedback">
            <strong>{answered.correct?t.good:t.wrong}</strong>
            <p>{question.explain(answered.choice).message}</p>
          </div>}
          {answered && step==='game' && (!answered.correct
            ? <button className="faro-primary" onClick={()=>change({game:{...route.game,last:undefined}})}>{t.tryAgain}</button>
            : <button className="faro-primary" onClick={()=>change({stage:gameIndex+1>=content.game.length?'check':'game',game:{index:Math.min(gameIndex+1,content.game.length-1),completed:gameIndex+1}})}>{t.next}<ArrowRight size={17} aria-hidden /></button>)}

        </>}
        {task && <>
          <p>{t.noHelp}</p>
          <form onSubmit={e=>{e.preventDefault();submitMeasure();}} className="faro-choices">
            <fieldset disabled={!!answered} className="faro-choices">
              <legend>{task.prompt}</legend>
              <div className="faro-inputs">
                <label>{t.number}<input value={fields.raw} inputMode="decimal" maxLength={10} onChange={e=>{
                  if(/^[\d.,]{0,10}$/.test(e.target.value))setFields({raw:e.target.value});
                }} /></label>
                <label>{t.unit}<select aria-label={t.unit} value={fields.unit} onChange={e=>setFields({unit:e.target.value})}><option value="">{t.choose}</option><option>cm</option><option>m</option></select></label>
              </div>
              <fieldset className="faro-reasons">
                <legend>{task.reasonLabel}</legend>
                {task.reasons.map(r=><label key={r.id}>
                  <input type="radio" name={'faro-'+step+'-reason'} value={r.id}
                    checked={fields.reason===r.id} onChange={()=>setFields({reason:r.id})} />
                  <span>{r.label}</span>
                </label>)}
              </fieldset>
              {!answered && <button className="faro-primary" type="submit">{t.verify}</button>}
            </fieldset>
          </form>
          {invalid && !answered && <p role="alert">{t.invalid}</p>}
          {measureFeedback && <div role="status" className="faro-feedback">
            <strong>{t.valueUnit}: {measureFeedback.valueCorrect?t.correct:t.revise}</strong><p>{measureFeedback.feedback}</p>
            <strong>{t.reasoning}: {measureFeedback.reasonCorrect?t.correct:t.revise}</strong><p>{measureFeedback.reasonFeedback}</p>
          </div>}
          {answered && <button className="faro-primary" onClick={()=>move('project')}>{step==='check'?t.next:t.backProject}<ArrowRight size={17} aria-hidden /></button>}
        </>}
        {step==='project' && <>
          <p>{content.project}</p>
          <button className="faro-primary" onClick={onProject}>{hasDraft?t.openDraft:t.createDraft}<ArrowRight size={17} aria-hidden /></button>
          {canReviewFaro(route,day)
            ? <button className="faro-secondary" onClick={()=>move('review')}>{t.review}</button>
            : <p className="faro-note">{t.whenReview}</p>}
        </>}
      </article>
      <aside className="faro-card faro-evidence" aria-label={t.current}>
        <h2><BookOpen size={19} aria-hidden /> {t.current}</h2>
        <dl>
          <div><dt>{t.game}</dt><dd>{route.game.completed}/{content.game.length}</dd></div>
          <div><dt>{t.first}</dt><dd>{summary(route.first)}</dd></div>
          <div><dt>{t.reviewEvidence}</dt><dd>{summary(route.review)}</dd></div>
        </dl>
        <p><CheckCircle2 size={16} aria-hidden />{t.notGrade}</p>
      </aside>
    </div>
  </section>;
}
