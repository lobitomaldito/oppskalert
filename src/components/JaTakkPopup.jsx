import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { track } from '../lib/analytics';
import { ruter } from '../lib/site';
import { PilHoyre } from './Ikon';
import './JaTakkPopup.css';

/* «Ja takk til demo». Montert i Shell, så den finnes på alle sider (8.12.2026).

   To varianter:
   · Kom de fra en lenke i vår mail, har adressen `k` (mail-lenkens id, satt av
     ringeappen for kalde mottakere: /arbeid fra kald mail, forsiden fra
     signaturen). Da er det ett trykk: `k` sier hvem det er, ringeappen legger
     kortet i «Lage demo», og skyrutinen bygger utkastet. Firmanavnfeltet ble
     fjernet 8.12.2026: det la til et steg uten å gi oss noe vi ikke visste.
   · Alle andre (Google, direkte): firmanavn og e-post. Ringeappen bruker
     kortet som finnes på adressen, ellers lager den et nytt.

   Når: /arbeid fra kald mail etter 5 s, der popupen har gitt ja (2 av ca. 30
   besøk 7.–8. des, mot 0 av ca. 67 uten). Ellers når prisene er i bildet eller
   de åpner /priser, og senest etter 20 s i fanen. Aldri med en gang de lander:
   Google straffer popuper som dekker innholdet ved ankomst fra søk.
   Én gang per fane. `k`, starttid og «vist» ligger i sessionStorage, som tømmes
   når fanen lukkes. Native <dialog>: fokusfelle, Esc og bakgrunn uten kode. */
const API = 'https://oppskalert-ringeapp.vercel.app/api/arbeid-ja';
const ARBEID_MS = 5000;
const PRISER_MS = 3000;
const MAKS_MS = 20000;
const IKKE_PA = ['/personvern', '/kontakt', '/gratis-nettsidesjekk', '/admin'];
const LAGER = { k: 'ja_takk_k', start: 'ja_takk_start', vist: 'ja_takk_vist' };

const les = (n) => { try { return sessionStorage.getItem(n); } catch { return null; } };
const lagre = (n, v) => { try { sessionStorage.setItem(n, v); } catch { /* privat modus */ } };

/* Knappene på /arbeid åpner popupen med denne. */
export const apneJaTakk = () => window.dispatchEvent(new Event('ja-takk:apne'));

const prisSynlig = () => {
  const el = document.getElementById('priser');
  return Boolean(el && el.getBoundingClientRect().top < window.innerHeight * 0.6);
};

const JaTakkPopup = () => {
  const { pathname, search } = useLocation();
  const dialog = useRef(null);
  const apnet = useRef(0);
  const [k, setK] = useState(null);
  const [firma, setFirma] = useState('');
  const [epost, setEpost] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sender | ferdig | feil
  const [feil, setFeil] = useState('');

  const side = pathname.replace(/\/$/, '');
  const fraKaldMail = side === '/arbeid' && new URLSearchParams(search).get('fra') === 'utkast';

  useEffect(() => {
    const fraAdressen = new URLSearchParams(search).get('k');
    if (fraAdressen) lagre(LAGER.k, fraAdressen);
    setK(fraAdressen || les(LAGER.k));
  }, [search]);

  const apne = (grunn) => {
    if (dialog.current?.open) return;
    lagre(LAGER.vist, '1');
    apnet.current = Date.now();
    dialog.current?.showModal();
    track('arbeid_ja_vist', { grunn, side: side || '/', variant: les(LAGER.k) ? 'mail' : 'skjema' });
  };

  useEffect(() => {
    const knapp = () => apne('knapp');
    window.addEventListener('ja-takk:apne', knapp);
    return () => window.removeEventListener('ja-takk:apne', knapp);
  });

  useEffect(() => {
    if (les(LAGER.vist) || IKKE_PA.some((p) => side.startsWith(p))) return undefined;
    const start = Number(les(LAGER.start)) || Date.now();
    lagre(LAGER.start, String(start));
    const sjekk = () => {
      if (les(LAGER.vist)) return;
      const tid = Date.now() - start;
      if (fraKaldMail && tid >= ARBEID_MS) apne('arbeid');
      else if (side === '/priser' && tid >= PRISER_MS) apne('priser');
      else if (prisSynlig()) apne('priser');
      else if (tid >= MAKS_MS) apne('tid');
    };
    const t = setInterval(sjekk, 500);
    window.addEventListener('scroll', sjekk, { passive: true });
    return () => { clearInterval(t); window.removeEventListener('scroll', sjekk); };
  }, [side, fraKaldMail]);

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sender') return;
    if (!k && (firma.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(epost.trim()))) {
      setFeil('Skriv firmanavnet og en e-postadresse jeg kan sende lenken til.');
      setStatus('feil');
      return;
    }
    setStatus('sender');
    const body = k
      ? { k, side }
      : { firma: firma.trim(), epost: epost.trim(), nettadresse: honeypot, ms: Date.now() - apnet.current, side };
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) {
        const svar = await r.json().catch(() => ({}));
        throw new Error(svar.feil || String(r.status));
      }
      track('arbeid_ja_sendt', { side: side || '/', variant: k ? 'mail' : 'skjema' });
      setStatus('ferdig');
    } catch (err) {
      setFeil(err.message === 'Sjekk e-postadressen'
        ? 'Den e-postadressen ser ikke ut til å ta imot mail. Sjekk den, eller ring meg.'
        : k ? 'Det gikk ikke å sende. Svar ja på mailen i stedet, så ordner jeg det.' : 'Det gikk ikke å sende. Prøv igjen, eller ring meg.');
      setStatus('feil');
    }
  };

  return (
    <dialog
      ref={dialog}
      className="ja-takk"
      aria-labelledby="ja-takk-tittel"
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      {status === 'ferdig' ? (
        <div className="ja-takk__innhold">
          <h2 id="ja-takk-tittel" className="ja-takk__tittel">Takk! Da gjør jeg utkastet klart.</h2>
          <p className="ja-takk__tekst">Du får lenken på mail. Du trenger ikke gjøre noe mer.</p>
          <form method="dialog">
            <button className="knapp">Se mer av arbeidet</button>
          </form>
        </div>
      ) : (
        <form className="ja-takk__innhold" onSubmit={send} noValidate>
          <h2 id="ja-takk-tittel" className="ja-takk__tittel">
            {k ? 'Vil du se utkastet til den nye siden din?' : 'Vil du se hvordan din nye nettside kan bli?'}
          </h2>
          <p className="ja-takk__tekst">
            {k
              ? 'Trykk ja, så sender jeg deg lenken på mail. Gratis og uforpliktende.'
              : 'Jeg lager et utkast med ditt innhold og sender deg lenken. Gratis og uforpliktende.'}
          </p>
          {!k && (
            <>
              {/* Lokkefelt for roboter, se api/arbeid-ja.ts i ringeappen. */}
              <input
                type="text" name="nettadresse" value={honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true"
                onChange={(e) => setHoneypot(e.target.value)} className="ja-takk__lokk"
              />
              <label className="skjult" htmlFor="ja-takk-firma">Firmanavn</label>
              <input
                id="ja-takk-firma" className="ja-takk__felt" placeholder="Firmanavn" autoComplete="organization"
                maxLength={120} value={firma} onChange={(e) => setFirma(e.target.value)}
              />
              <label className="skjult" htmlFor="ja-takk-epost">E-post</label>
              <input
                id="ja-takk-epost" type="email" className="ja-takk__felt" placeholder="E-post" autoComplete="email"
                maxLength={200} value={epost} onChange={(e) => setEpost(e.target.value)}
              />
            </>
          )}
          {status === 'feil' && <p className="ja-takk__feil" role="alert">{feil}</p>}
          <div className="ja-takk__knapper">
            <button type="submit" className="knapp" disabled={status === 'sender'}>
              {status === 'sender' ? 'Sender …' : 'Ja takk'} <PilHoyre className="pil" />
            </button>
            <button type="button" className="ja-takk__nei" onClick={() => dialog.current.close()}>
              Nei takk, bare ser
            </button>
          </div>
          {!k && (
            <p className="ja-takk__smaa">
              Jeg bruker adressen bare til å sende deg utkastet. <Link to={ruter.personvern}>Personvern</Link>
            </p>
          )}
        </form>
      )}
    </dialog>
  );
};

export default JaTakkPopup;
