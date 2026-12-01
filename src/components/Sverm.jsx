import { useEffect, useRef } from 'react';
import { Penn, PilOpp, Sok, Telefon } from './Ikon';

/* Svermen rundt overskriften i heroen (1.12.2026). Elleve ting som svever
   rundt teksten: tre kundesider, et søketreff, en henvendelse, søyler,
   fire ikoner og en prikk. Kundesidene er valgt så ingen farge tar over:
   en blå, en grå og en lilla flis. Når siden lastes skyter de ut fra midten som fargede prikker
   og vokser til full størrelse. Det er ordet «oppskalert» vist som
   bevegelse: noe lite som blir stort.

   Etter innkjøringen står tingene stille. De flytter seg bare når
   brukeren gjør noe: litt mot musepekeren, og utover når siden rulles.
   Ingen evig sløyfe, så det trengs ingen pauseknapp (WCAG 2.2.2).

   Alt her er pynt og skjult for skjermlesere. Det som står på kortene er
   sant: Prana Yoga Studio sto øverst på google.no 26.11.2026 (samme treff
   som SokDemo viser), og sidene er ekte kundesider fra /arbeid.

   Plass, størrelse og vinkel ligger i index.css under .sverm, én klasse
   per ting, så mobil kan flytte dem uten at markupen endres. */
const Sverm = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest('section');
    if (!el || !hero) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ramme = 0;
    const flytt = (e) => {
      cancelAnimationFrame(ramme);
      ramme = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    hero.addEventListener('pointermove', flytt, { passive: true });
    return () => { hero.removeEventListener('pointermove', flytt); cancelAnimationFrame(ramme); };
  }, []);

  const bilde = (fil, forhold) => (
    <img
      src={`/websider/vegg/${fil}.webp`}
      alt=""
      width="480"
      height={Math.round(480 / forhold)}
      style={{ aspectRatio: forhold }}
      decoding="async"
    />
  );

  return (
    <div ref={ref} className="sverm" aria-hidden="true">
      <div className="sverm-ting sverm-side-a"><div className="sverm-kropp sverm-bilde">{bilde('kolflaath-mobil', 2 / 3)}</div></div>
      <div className="sverm-ting sverm-sok"><div className="sverm-kropp sverm-ikon"><Sok /></div></div>
      <div className="sverm-ting sverm-treff">
        <div className="sverm-kropp sverm-kort">
          <span className="treff-sok"><Sok /> hot yoga kristiansand</span>
          <b>Prana Yoga Studio</b>
          <span className="treff-plass"><i /> Øverst på Google</span>
        </div>
      </div>
      <div className="sverm-ting sverm-pil"><div className="sverm-kropp sverm-ikon"><PilOpp /></div></div>
      <div className="sverm-ting sverm-ring"><div className="sverm-kropp sverm-ikon"><Telefon /></div></div>
      <div className="sverm-ting sverm-prikk"><div className="sverm-kropp" /></div>
      <div className="sverm-ting sverm-side-b"><div className="sverm-kropp sverm-bilde">{bilde('progressive-diplomacy-pc', 1)}</div></div>
      <div className="sverm-ting sverm-soyler"><div className="sverm-kropp"><i /><i /><i /></div></div>
      <div className="sverm-ting sverm-ny"><div className="sverm-kropp sverm-kort"><i /> Ny henvendelse</div></div>
      <div className="sverm-ting sverm-penn"><div className="sverm-kropp sverm-ikon"><Penn /></div></div>
      <div className="sverm-ting sverm-side-c"><div className="sverm-kropp sverm-bilde">{bilde('steinar-husby-mobil', 2 / 3)}</div></div>
    </div>
  );
};

export default Sverm;
