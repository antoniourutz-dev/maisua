import { ArrowRight, BookOpen, Clock3, MapPin, PencilLine, ShieldCheck } from 'lucide-react';
import type { MouseEventHandler } from 'react';
import './hoy-prototype.css';

export type HoyStep = 'experiment' | 'game' | 'check' | 'project' | 'review';
export type HoyResume = {
  step: HoyStep;
  draftSaved?: boolean;
  stepLabel?: string;
  detail?: string;
};
export type HoyPrototypeProps = {
  resume?: HoyResume | null;
  step?: string;
  hasDraft?: boolean;
  returning?: boolean;
  language?: 'es' | 'eu';
  onStart: MouseEventHandler<HTMLButtonElement>;
};

const stages: { id: HoyStep; label: string; detail: string }[] = [
  { id: 'experiment', label: 'Explora el mapa', detail: 'Prueba cómo cambia la distancia real al mover la escala. El mapa y la tabla cuentan lo mismo.' },
  { id: 'game', label: 'Practica con pistas', detail: 'Aplica la misma escala a otro trayecto. Puedes pedir una pista y volver a intentarlo.' },
  { id: 'check', label: 'Comprueba sin ayuda', detail: 'Resuelve un caso nuevo. Guardamos el primer intento por separado de la práctica.' },
  { id: 'project', label: 'Prepara tu ficha del faro', detail: 'Usa lo aprendido para planear la salida y justificar la distancia en tu ficha.' },
  { id: 'review', label: 'Repasa la escala', detail: 'Prueba un caso distinto para ver qué recuerdas. El repaso no cambia tu primer intento.' },
];

const stagesEu: typeof stages = [
  { id: 'experiment', label: 'Arakatu mapa', detail: 'Ikusi nola aldatzen den benetako distantzia eskala aldatzean. Mapak eta taulak datu berak erakusten dituzte.' },
  { id: 'game', label: 'Praktikatu pistekin', detail: 'Erabili eskala bera beste ibilbide batean. Pista eskatu eta berriro saia zaitezke.' },
  { id: 'check', label: 'Egiaztatu laguntzarik gabe', detail: 'Ebatzi kasu berri bat. Lehen saiakera praktikatik bereizita gordeko da.' },
  { id: 'project', label: 'Prestatu itsasargiaren fitxa', detail: 'Erabili ikasitakoa irteera antolatzeko eta fitxan distantzia azaltzeko.' },
  { id: 'review', label: 'Errepasatu eskala', detail: 'Probatu beste kasu bat zer gogoratzen duzun ikusteko. Errepasoak ez du lehen saiakera aldatzen.' },
];

const copy = {
  es: {
    today:'Hoy', grade:'Maisua · 1.º ESO', fresh:'Una tarea para empezar, una idea para llevarte.', returning:'Sigue desde donde lo dejaste.',
    math:'Matemáticas', scale:'Escala', context:'Primera actividad', title:'¿A qué distancia está el faro?',
    detail:'Aprende a convertir la distancia de un mapa a la real. Empieza con un trayecto corto y termina preparando tu propia salida.',
    start:'Empezar', continue:'Continuar', draft:'Borrador guardado en este navegador', local:'Práctica local, no es una nota oficial',
    time:'Primer paso: unos 6 min', caption:'Costa vasca', path:'Rumbo al faro',
    pathTag:'Matemáticas · Escala y distancia', foot:'Sin cuenta ni micrófono. Tu trabajo no se envía al centro.',
    stepCount:(n:number)=>`Paso ${n} de ${stages.length}`,
  },
  eu: {
    today:'Gaur', grade:'Maisua · DBH 1', fresh:'Hasteko zeregin bat, gogoan hartzeko ideia bat.', returning:'Jarraitu utzi zenuen lekutik.',
    math:'Matematika', scale:'Eskala', context:'Lehen jarduera', title:'Zer distantziatara dago itsasargia?',
    detail:'Ikasi mapako distantzia benetako distantzia bihurtzen. Hasi ibilbide labur batekin eta prestatu zeure irteera.',
    start:'Hasi', continue:'Jarraitu', draft:'Zirriborroa nabigatzaile honetan gordeta', local:'Tokiko praktika, ez da nota ofiziala',
    time:'Lehen urratsa: 6 min inguru', caption:'Euskal kostaldea', path:'Itsasargirantz',
    pathTag:'Matematika · Eskala eta distantzia', foot:'Konturik eta mikrofonorik gabe. Zure lana ez da ikastetxera bidaltzen.',
    stepCount:(n:number)=>`${n}. urratsa (${stages.length} guztira)`,
  },
};

function CoastMap() {
  return (
    <svg className="hoy-pilot__map" viewBox="0 0 430 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hoy-pilot-grid" width="27" height="27" patternUnits="userSpaceOnUse">
          <path d="M27 0H0V27" fill="none" stroke="#286b65" strokeOpacity=".24" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="430" height="290" fill="#c7e4dc" />
      <path d="M0 24C66 12 95 59 145 68s81-22 115-8c43 19 39 61 74 84 26 17 53 19 96 14v132H0Z" fill="#f3e8c6" />
      <path d="M0 43C66 31 92 77 145 87s83-22 109-8c36 17 33 56 70 82 30 21 66 22 106 18M0 65C69 54 88 98 144 108s82-19 104-9c31 14 29 55 64 79 38 26 69 22 118 25M0 91c63-8 81 29 143 37s81-16 99-6c26 14 25 52 63 77 37 25 80 22 125 21M0 123c60-14 80 29 142 30s79-15 93 1c23 22 28 51 60 65s83 20 135 22" fill="none" stroke="#8ba56b" strokeOpacity=".75" strokeWidth="1.25" />
      <path d="M0 24C66 12 95 59 145 68s81-22 115-8c43 19 39 61 74 84 26 17 53 19 96 14" stroke="#296d63" strokeWidth="2" fill="none" />
      <path d="M0 198c65-12 101 15 139 4 22-6 55-4 72 9 22 17 53 38 89 37" stroke="#30695d" strokeOpacity=".37" strokeWidth="1.4" fill="none" />
      <rect width="430" height="290" fill="url(#hoy-pilot-grid)" />
      <path d="M78 233C98 193 141 193 163 163c25-32 43-41 64-47 20-6 43-3 63 16l30 32" stroke="#f8f2e2" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M78 233C98 193 141 193 163 163c25-32 43-41 64-47 20-6 43-3 63 16l30 32" stroke="#ac572d" strokeWidth="3" strokeDasharray="4 7" strokeLinecap="round" fill="none" />
      <circle cx="78" cy="233" r="8" fill="#fffdf5" stroke="#ac572d" strokeWidth="3" />
      <circle cx="320" cy="164" r="20" fill="#fffdf5" stroke="#ac572d" strokeWidth="2.5" />
      <path d="M315 171h10l-2-12h-6l-2 12Zm1-12v-4h8v4m-9-4 5-4 5 4" stroke="#813e20" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(-28 0)"><circle cx="380" cy="52" r="26" fill="#f4f4dc" stroke="#3b7267" />
      <path d="M380 37l5 16-5 5-5-5 5-16Z" fill="#1e5c54" />
      <path d="M380 58v10M365 52h5m20 0h5" stroke="#3b7267" strokeLinecap="round" strokeWidth="1.4" />
      <text x="380" y="34" textAnchor="middle" fill="#184e48" fontSize="8" fontFamily="system-ui" fontWeight="700">N</text></g>
    </svg>
  );
}

export function HoyPrototype({ resume, onStart, step, hasDraft, returning, language = 'es' }: HoyPrototypeProps) {
  const t = copy[language];
  const localizedStages = language === 'eu' ? stagesEu : stages;
  const isReturning = returning ?? Boolean(resume);
  const stepKey = resume?.step ?? step;
  const idx = isReturning ? Math.max(0, localizedStages.findIndex(({ id }) => id === stepKey)) : 0;
  const stage = localizedStages[idx];
  const explicitStep = step && !localizedStages.some(({ id }) => id === step) ? step : undefined;
  const title = isReturning ? resume?.stepLabel || explicitStep || stage.label : t.title;
  const detail = isReturning ? resume?.detail || stage.detail : t.detail;
  return (
    <section className="hoy-pilot" aria-label={t.today} lang={language}>
      <div className="hoy-pilot__lead">
        <p className="hoy-pilot__overline"><BookOpen size={16} aria-hidden="true" /> {t.grade}</p>
        <h1>{t.today}</h1>
        <p className="hoy-pilot__intro">{isReturning ? t.returning : t.fresh}</p>
      </div>
      <section className="hoy-pilot__focus" aria-labelledby="hoy-pilot-task-title">
        <div className="hoy-pilot__work">
          <p className="hoy-pilot__subject"><MapPin size={15} aria-hidden="true" /> {t.math} <span aria-hidden="true">/</span> {t.scale}</p>
          <p className="hoy-pilot__context">{isReturning ? t.stepCount(idx+1) : t.context}</p>
          <h2 id="hoy-pilot-task-title">{title}</h2>
          <p className="hoy-pilot__detail">{detail}</p>
          <button type="button" className="hoy-pilot__cta" onClick={onStart}>
            {isReturning ? t.continue : t.start} <ArrowRight size={19} aria-hidden="true" />
          </button>
          <p className="hoy-pilot__note">
            {(resume?.draftSaved ?? hasDraft) ? <><PencilLine size={16} aria-hidden="true" /> {t.draft}</>
              : isReturning ? <><ShieldCheck size={16} aria-hidden="true" /> {t.local}</>
              : <><Clock3 size={16} aria-hidden="true" /> {t.time}</>}
          </p>
        </div>
        <div className="hoy-pilot__art" aria-hidden="true"><CoastMap /><span>{t.caption} <b>01</b></span></div>
      </section>
      <section className="hoy-pilot__path" aria-labelledby="hoy-pilot-path-title">
        <div className="hoy-pilot__pathheading">
          <p>{t.pathTag}</p>
          <h2 id="hoy-pilot-path-title">{t.path}</h2>
        </div>
        <ol>
          {localizedStages.map(({id, label},i) => (
            <li key={id} aria-current={i === idx ? 'step' : undefined}>
              <span className="hoy-pilot__step" aria-hidden="true">{i + 1}</span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
      </section>
      <p className="hoy-pilot__foot"><ShieldCheck size={16} aria-hidden="true" /> {t.foot}</p>
    </section>
  );
}

export default HoyPrototype;
