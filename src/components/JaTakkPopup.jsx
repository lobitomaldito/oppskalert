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

/* Når popupen kommer (8.12.2026, før: etter 2,5 s). Tidligst etter MIN_MS, og da
   bare når de har scrollet en skjermhøyde eller åpnet et eksempel, så de har sett
   noen sider først. Etter MAKS_MS kommer den uansett. Tiden telles fra første
   besøk i fanen, også på tvers av case-sidene, og popupen vises én gang per fane.
   `k` og tidene ligger i sessionStorage, som tømmes når fanen lukkes. */
const MIN_MS = 10_000;
const MAKS_MS = 25_000;
const K = 'ja_takk_k';
const START = 'ja_takk_start';
const VIST = 'ja_takk_vist';

const lagret = (n) => { try { return sessionStorage.getItem(n); } catch { return null; } };
const lagre = (n, v) => { try { sessionStorage.setItem(n, v); } catch { /* privat modus */ } };

/* `k` fra adressen (/arbeid?fra=utkast&k=…) eller fra tidligere i fanen. */
export const jaTakkK = (fraAdressen) => {
  if (fraAdressen) lagre(K, fraAdressen);
  return fraAdressen || lagret(K);
};

const JaTakkPopup = forwardRef(({ k, utforsket = false }, ref) => {
  const dialog = useRef(null);
  const [firma, setFirma] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sender | ferdig | feil

  const apne = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  useImperativeHandle(ref, () => ({ apne }));

  useEffect(() => {
    if (lagret(VIST)) return undefined;
    const start = Number(lagret(START)) || Date.now();
    lagre(START, String(start));
    let scrollet = utforsket;
    let ferdig = false;
    const sjekk = () => {
      if (ferdig) return;
      const tid = Date.now() - start;
      if ((tid >= MIN_MS && scrollet) || tid >= MAKS_MS) {
        ferdig = true;
        lagre(VIST, '1');
        apne();
        track('arbeid_ja_vist', { sekunder: Math.round(tid / 1000), scrollet });
      }
    };
    const onScroll = () => {
      if (!scrollet && window.scrollY > window.innerHeight) { scrollet = true; sjekk(); }
    };
    const t = setInterval(sjekk, 1000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearInterval(t); window.removeEventListener('scroll', onScroll); };
  }, [utforsket]);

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
