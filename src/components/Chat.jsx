import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { sporsmal } from '../lib/demo-innhold';
import { kontakt, ruter } from '../lib/site';
import { PilOpp } from './Ikon';

/* Spørsmålsboksen nede til høyre (1.12.2026). Dette er designet, uten
   noe API bak: svarene er de samme spørsmålene og svarene som står i
   FAQ-en (`sporsmal`), og et spørsmål som er skrevet inn blir matchet mot
   dem på ord. Finnes det ikke noe svar, sier boksen det rett ut og viser
   telefonnummeret. Den later aldri som om en robot har tenkt.

   Når et ekte API kommer, er det `finnSvar` som byttes ut. Resten av
   komponenten trenger ikke vite hvor svaret kommer fra.

   Panelet er en dialog: knappen sier om den er åpen, Escape lukker,
   fokus går til skrivefeltet når den åpnes og tilbake til knappen når
   den lukkes, og nye svar leses opp (aria-live). */
const ORDSKILLE = /[^a-zæøå0-9]+/;
const FYLLORD = new Set(['hva', 'hvor', 'hvem', 'hvordan', 'hvorfor', 'når', 'kan', 'jeg', 'det', 'den', 'dette', 'med', 'til', 'for', 'som', 'har', 'er', 'en', 'et', 'på', 'av', 'og', 'du', 'meg', 'min', 'mitt', 'dere', 'vil', 'skal', 'må', 'om', 'i']);
// Ord folk bruker som ikke står i spørsmålene, pekt til et ord som gjør det.
const SYNONYM = { pris: 'koste', prisen: 'koste', priser: 'koste', koster: 'koste', dyrt: 'koste', billig: 'lavere', lang: 'tid', fort: 'tid', raskt: 'tid', levering: 'tid', eie: 'eier', domene: 'eier', syk: 'skjer', gammel: 'allerede' };
const ordI = (tekst) => tekst.toLowerCase().split(ORDSKILLE).filter((o) => o.length > 1 && !FYLLORD.has(o)).map((o) => SYNONYM[o] || o);
const rot = (ord) => ord.slice(0, 5);
const register = sporsmal.map(([q, a]) => ({ q, a, qRot: new Set(ordI(q).map(rot)), aRot: new Set(ordI(a).map(rot)) }));

const finnSvar = (tekst) => {
  const sok = ordI(tekst).map(rot);
  let best = null;
  let bestPoeng = 0;
  for (const r of register) {
    const poeng = sok.reduce((sum, o) => sum + (r.qRot.has(o) ? 3 : r.aRot.has(o) ? 1 : 0), 0);
    if (poeng > bestPoeng) { best = r; bestPoeng = poeng; }
  }
  return bestPoeng >= 3 ? best : null;
};

const Chat = () => {
  const [apen, setApen] = useState(false);
  const [meldinger, setMeldinger] = useState([]);
  const [tekst, setTekst] = useState('');
  const [tenker, setTenker] = useState(false);
  const felt = useRef(null);
  const knapp = useRef(null);
  const bunn = useRef(null);
  const ur = useRef(null);

  useEffect(() => {
    if (!apen) return;
    felt.current?.focus();
    const lukk = (e) => { if (e.key === 'Escape') { setApen(false); knapp.current?.focus(); } };
    window.addEventListener('keydown', lukk);
    return () => window.removeEventListener('keydown', lukk);
  }, [apen]);

  useEffect(() => { bunn.current?.scrollIntoView({ block: 'end' }); }, [meldinger, tenker]);
  useEffect(() => () => clearTimeout(ur.current), []);

  const spor = (sporsmalet, ferdigSvar) => {
    const q = sporsmalet.trim();
    if (!q || tenker) return;
    const treff = ferdigSvar ? { q, a: ferdigSvar } : finnSvar(q);
    setMeldinger((m) => [...m, { fra: 'deg', tekst: q }]);
    setTekst('');
    setTenker(true);
    // En kort pause så svaret ikke bare smeller inn. Ingen venter på noe.
    ur.current = setTimeout(() => {
      setTenker(false);
      setMeldinger((m) => [...m, treff ? { fra: 'meg', tekst: treff.a } : { fra: 'meg', ukjent: true }]);
    }, 700);
  };

  const stilt = new Set(meldinger.filter((m) => m.fra === 'deg').map((m) => m.tekst));
  const forslag = sporsmal.filter(([q]) => !stilt.has(q)).slice(0, meldinger.length ? 3 : 4);

  return (
    <div className={apen ? 'chat er-apen' : 'chat'}>
      {apen && (
        <div id="chat-panel" className="chat-panel" role="dialog" aria-label="Spør Oppskalert">
          <header className="chat-topp">
            <img src="/founders/aleksander-160.webp" alt="" width="80" height="80" />
            <p><b>Spør meg om noe</b><span>Svarene har jeg skrevet selv</span></p>
            <button type="button" className="chat-lukk" onClick={() => { setApen(false); knapp.current?.focus(); }}>
              <span aria-hidden="true" /><span className="skjult">Lukk</span>
            </button>
          </header>
          <div className="chat-logg" aria-live="polite">
            <p className="chat-boble meg">
              Hei! Her får du svar på det folk spør meg mest om. Velg et spørsmål under, eller skriv ditt eget.
            </p>
            {meldinger.map((m, n) => (
              m.ukjent ? (
                <div key={n} className="chat-boble meg">
                  <p>Det har jeg ikke et ferdig svar på her. Ring meg på {kontakt.telefon}, eller send meg spørsmålet, så svarer jeg selv.</p>
                  <p className="chat-valg">
                    <a className="knapp" href={`tel:${kontakt.tel}`}>Ring meg</a>
                    <Link className="knapp knapp-tom" to={ruter.kontakt}>Send en melding</Link>
                  </p>
                </div>
              ) : (
                <p key={n} className={`chat-boble ${m.fra}`}>{m.tekst}</p>
              )
            ))}
            {tenker && <p className="chat-boble meg chat-tenker"><i /><span className="skjult">Finner svaret</span></p>}
            {!tenker && forslag.length > 0 && (
              <ul className="chat-forslag">
                {forslag.map(([q, a]) => (
                  <li key={q}><button type="button" onClick={() => spor(q, a)}>{q}</button></li>
                ))}
              </ul>
            )}
            <span ref={bunn} />
          </div>
          <form className="chat-skriv" onSubmit={(e) => { e.preventDefault(); spor(tekst); }}>
            <label className="skjult" htmlFor="chat-felt">Skriv et spørsmål</label>
            <input
              id="chat-felt"
              ref={felt}
              value={tekst}
              onChange={(e) => setTekst(e.target.value)}
              placeholder="Skriv et spørsmål"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" disabled={!tekst.trim() || tenker}>
              <PilOpp /><span className="skjult">Send</span>
            </button>
          </form>
        </div>
      )}
      <button
        ref={knapp}
        type="button"
        className="chat-knapp"
        aria-expanded={apen}
        aria-controls="chat-panel"
        onClick={() => setApen((a) => !a)}
      >
        <i aria-hidden="true" /> {apen ? 'Lukk' : 'Spør meg'}
      </button>
    </div>
  );
};

export default Chat;
