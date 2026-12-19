import { useState } from 'react';

// Modelo cualitativo de aula. No son resultados observados ni una simulación calibrada.
// Euskara berria: irakasle euskaldunak berrikusteko.
export function NaturEcosystemExperiment() {
  const [dry, setDry] = useState(false);
  const [guess, setGuess] = useState('');
  const [reveal, setReveal] = useState(false);
  const expected = dry ? 'zalantza' : 'igoera';

  function changeScenario(value: boolean) {
    setDry(value);
    setGuess('');
    setReveal(false);
  }

  return (
    <section className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-6 space-y-3"
      aria-labelledby="natur-ecosystem-experiment">
      <h3 id="natur-ecosystem-experiment" className="font-display font-bold text-xl">Elika-sarea: egin aurreikuspena</h3>
      <p>Ikasgelako eredua, ez landa-neurketa. Geziak elikagaitik kontsumitzailera doaz: belarra → untxia → azeria; haziak → sagua → azeria.</p>
      <fieldset className="space-y-2">
        <legend className="font-bold">Aukeratu eszenatokia</legend>
        <label className="block"><input type="radio" name="nature-scenario" checked={!dry} onChange={() => changeScenario(false)} /> Azeri gutxiago, belar kopuru bera</label>
        <label className="block"><input type="radio" name="nature-scenario" checked={dry} onChange={() => changeScenario(true)} /> Azeri gutxiago eta lehorteak belarra urritu du</label>
      </fieldset>
      <label className="block font-bold">
        Epe laburrean, zein ondorio babesten dute emandako datuek?
        <select className="field mt-2" value={guess} onChange={(e) => { setGuess(e.target.value); setReveal(false); }}>
          <option value="">Aukeratu aurreikuspen bat</option>
          <option value="igoera">Harraparien presioa arintzeak ugaritzea erraztuko luke; ez da kontrako eraginik deskribatu</option>
          <option value="jaitsiera">Elikagai faltak jaitsiera eragingo luke; ez da kontrako eraginik deskribatu</option>
          <option value="zalantza">Bi eragin kontrajarri daude; ezin dugu aldaketaren noranzkoa erabaki</option>
        </select>
      </label>
      <button type="button" className="secondary" disabled={!guess || reveal} onClick={() => setReveal(true)}>Azalpena ikusi</button>
      {reveal && (
        <p role="status" className="rounded-xl p-3 bg-emerald-50">
          <strong>{guess === expected ? 'Ereduarekin bat dator. ' : 'Begiratu baldintzei berriro. '}</strong>
          {dry
            ? 'Azeri gutxiagok harraparien presioa arindu dezake, baina belar gutxiagok untxien elikadura muga dezake. Ez dakigu bi eraginetatik zein den handiagoa.'
            : 'Azeri gutxiagok harraparien presioa arindu dezake. Beste baldintzak antzekoak badira, untxi gehiago egon litezke; ez da kopuru ziurra.'}
        </p>
      )}
    </section>
  );
}
