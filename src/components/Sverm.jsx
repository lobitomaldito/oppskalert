import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Penn, PilOpp, Sok, Telefon } from './Ikon';

/* Svermen rundt overskriften i heroen (1.12.2026). Elleve ting som svever
   rundt teksten: tre kundesider, et søketreff, en henvendelse, søyler,
   fire ikoner og en prikk. Kundesidene er flate skjermbilder, så fargen
   på dem er kundens egen. Når siden lastes skyter de ut fra midten som fargede prikker
   og vokser til full størrelse. Det er ordet «oppskalert» vist som
   bevegelse: noe lite som blir stort.

   Etter innkjøringen står tingene stille. De flytter seg bare når
   brukeren gjør noe: litt mot musepekeren, utover når siden rulles, og
   de kan dras rundt og spretter tilbake når de slippes.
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

    // Tingene kan dras (1.12.2026). Slipper du, spretter de tilbake på
    // plass. --dx og --dx er forskyvningen i piksler, og .er-dratt slår av
    // den myke overgangen mens tingen følger hånda eller spretter.
    const rydd = [...el.querySelectorAll('.sverm-ting')].map((t) => {
      let start = null;
      const ned = (e) => {
        if (e.button !== 0) return;
        t.setPointerCapture(e.pointerId);
        gsap.killTweensOf(t);
        const cs = getComputedStyle(t);
        start = {
          x: e.clientX - (parseFloat(cs.getPropertyValue('--dx')) || 0),
          y: e.clientY - (parseFloat(cs.getPropertyValue('--dy')) || 0),
        };
        t.classList.add('er-dratt', 'er-holdt');
      };
      const dra = (e) => {
        if (!start) return;
        t.style.setProperty('--dx', (e.clientX - start.x).toFixed(1));
        t.style.setProperty('--dy', (e.clientY - start.y).toFixed(1));
      };
      const slipp = () => {
        if (!start) return;
        start = null;
        t.classList.remove('er-holdt');
        gsap.to(t, {
          '--dx': 0, '--dy': 0, duration: 1.3, ease: 'elastic.out(1, 0.38)',
          onComplete: () => t.classList.remove('er-dratt'),
        });
      };
      t.addEventListener('pointerdown', ned);
      t.addEventListener('pointermove', dra);
      t.addEventListener('pointerup', slipp);
      t.addEventListener('pointercancel', slipp);
      return () => {
        gsap.killTweensOf(t);
        t.removeEventListener('pointerdown', ned);
        t.removeEventListener('pointermove', dra);
        t.removeEventListener('pointerup', slipp);
        t.removeEventListener('pointercancel', slipp);
      };
    });

    return () => {
      hero.removeEventListener('pointermove', flytt);
      cancelAnimationFrame(ramme);
      rydd.forEach((f) => f());
    };
  }, []);

  // De flate skjermbildene, ikke mockupene: da er fargen kundens egen.
  const bilde = (slug) => (
    <img
      src={`/websider/${slug}.webp`}
      /* Vist 7 til 15em bredt. Med 1x/2x hentet 3x-telefoner 1800 px-fila
         til et bilde på 130 px (SEO-revisjon 11.12.2026, LCP 4,8 s). */
      srcSet={`/websider/${slug}.webp 900w, /websider/${slug}@2x.webp 1800w`}
      sizes="15em"
      alt=""
      width="900"
      height="563"
      decoding="async"
      draggable="false"
    />
  );

  return (
    <div ref={ref} className="sverm" aria-hidden="true">
      <div className="sverm-ting sverm-side-a"><div className="sverm-kropp sverm-bilde">{bilde('cecile-moroni')}</div></div>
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
      <div className="sverm-ting sverm-side-b"><div className="sverm-kropp sverm-bilde">{bilde('terapihusene')}</div></div>
      <div className="sverm-ting sverm-soyler"><div className="sverm-kropp"><i /><i /><i /></div></div>
      <div className="sverm-ting sverm-ny"><div className="sverm-kropp sverm-kort"><i /> Ny henvendelse</div></div>
      <div className="sverm-ting sverm-penn"><div className="sverm-kropp sverm-ikon"><Penn /></div></div>
      <div className="sverm-ting sverm-side-c"><div className="sverm-kropp sverm-bilde">{bilde('lillebekk')}</div></div>
    </div>
  );
};

export default Sverm;
