import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { track } from '../lib/analytics';
import { PilHoyre } from './Ikon';
import './JaTakkPopup.css';

/* «Ja takk til demo» for dem som klikket på /arbeid i kald mail (6.12.2026).
   Ringeappen legger `k` (mail-lenkens id) på adressen når klikket kom fra mailen
   og mottakeren ikke er i salgspipen (api/track.ts der). Ett felt og én knapp:
   firmanavnet går til ringeappen, som legger kortet i «Lage demo», og
   skyrutinen bygger utkastet. Mottakeren trenger ikke gjøre noe mer.
   Native <dialog>: fokusfelle, Esc og bakgrunn følger med uten kode. */
const API = 'https://oppskalert-ringeapp.vercel.app/api/arbeid-ja';
/* 5 s fra 8.12.2026 (før 2,5 s). Popupen er det eneste som har gitt ja fra
   mailklikkene: 2 av ca. 30 besøk 7.–8. des, mot 0 av ca. 67 uten popup, og begge
   fikk den tidlig. Én besøkende fikk den tre ganger, så den vises nå én gang per
   fane (sessionStorage, tømmes når fanen lukkes). Mål igjen ved ca. 100 besøk. */
const VENT_MS = 5000;
const VIST = 'ja_takk_vist';

const JaTakkPopup = forwardRef(({ k }, ref) => {
  const dialog = useRef(null);
  const [firma, setFirma] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sender | ferdig | feil

  const apne = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  useImperativeHandle(ref, () => ({ apne }));

  // Litt etter lasting, så de rekker å se at de er på riktig side først.
  useEffect(() => {
    try { if (sessionStorage.getItem(VIST)) return undefined; } catch { /* privat modus */ }
    const t = setTimeout(() => {
      try { sessionStorage.setItem(VIST, '1'); } catch { /* privat modus */ }
      apne();
      track('arbeid_ja_vist');
    }, VENT_MS);
    return () => clearTimeout(t);
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sender' || firma.trim().length < 2) return;
    setStatus('sender');
    try {
      const r = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ k, firma: firma.trim() }),
      });
      if (!r.ok) throw new Error(String(r.status));
      track('arbeid_ja_sendt');
      setStatus('ferdig');
    } catch {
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
        <form className="ja-takk__innhold" onSubmit={send}>
          <h2 id="ja-takk-tittel" className="ja-takk__tittel">Vil du se utkastet til den nye siden din?</h2>
          <p className="ja-takk__tekst">Skriv firmanavnet, så sender jeg deg lenken på mail. Gratis og uforpliktende.</p>
          <label className="skjult" htmlFor="ja-takk-firma">Firmanavn</label>
          <input
            id="ja-takk-firma"
            className="ja-takk__felt"
            placeholder="Firmanavn"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={120}
            value={firma}
            onChange={(e) => setFirma(e.target.value)}
          />
          {status === 'feil' && (
            <p className="ja-takk__feil" role="alert">Det gikk ikke å sende. Svar ja på mailen i stedet, så ordner jeg det.</p>
          )}
          <div className="ja-takk__knapper">
            <button type="submit" className="knapp" disabled={status === 'sender'}>
              {status === 'sender' ? 'Sender …' : 'Ja takk'} <PilHoyre className="pil" />
            </button>
            <button type="button" className="ja-takk__nei" onClick={() => dialog.current.close()}>
              Nei takk, bare ser
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
});

export default JaTakkPopup;
