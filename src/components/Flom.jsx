import { useEffect, useRef } from 'react';

/* Punktumet som vokser til det fyller heroen når siden rulles
   (1.12.2026). Reklamefilmen dette er lånt fra slutter med at alt
   trekker seg sammen til en prikk. Her går det andre veien: prikken blir
   stor, og fargen den ender i, er bakgrunnen til seksjonen under, så
   overgangen er sømløs.

   Flom er en sirkel som ligger nøyaktig bak punktumet i Merkeord. Størrelse
   og plass måles fra punktumet, og sirkelen vokser med rulleposisjonen til
   den dekker hele heroen. Den ligger bak teksten og bak svermen.

   Bredde og høyde endres, ikke transform: en liten sirkel skalert opp
   seksti ganger får uskarp kant.

   Med redusert bevegelse gjør komponenten ingenting, og heroen står hvit. */
const Flom = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest('section');
    const prikk = hero?.querySelector('.merke-prikk');
    if (!el || !hero || !prikk) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let maal = null;
    let ramme = 0;
    const tegn = () => {
      ramme = 0;
      if (!maal) return;
      // Ferdig etter en halv hero, så hele flata er farget før seksjonen
      // under er kommet halvveis opp på skjermen.
      const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.5)));
      const e = p * p * (3 - 2 * p);
      const side = maal.side + (maal.full - maal.side) * e;
      el.style.width = `${side}px`;
      el.style.height = `${side}px`;
      el.style.left = `${maal.cx - side / 2}px`;
      el.style.top = `${maal.cy - side / 2}px`;
      el.style.setProperty('--p', e.toFixed(3));
      el.style.opacity = p > 0.004 ? '1' : '0';
    };
    const mal = () => {
      // Bare på toppen av siden og når ingen bokstav er forstørret, ellers
      // måler vi et punktum som er flyttet.
      if (prikk.style.transform) return;
      const h = hero.getBoundingClientRect();
      const r = prikk.getBoundingClientRect();
      if (!r.width) return;
      const cx = r.left - h.left + r.width / 2;
      const cy = r.top - h.top + r.height / 2;
      const lengst = Math.max(
        Math.hypot(cx, cy), Math.hypot(h.width - cx, cy),
        Math.hypot(cx, h.height - cy), Math.hypot(h.width - cx, h.height - cy),
      );
      maal = { cx, cy, side: r.width, full: lengst * 2 + 4 };
      tegn();
    };
    const rull = () => { if (!ramme) ramme = requestAnimationFrame(tegn); };

    // Ordet skaleres opp i 1,3 sekunder ved lasting. Mål etterpå.
    const ur = setTimeout(mal, 1500);
    document.fonts?.ready.then(() => setTimeout(mal, 1500));
    const ro = 'ResizeObserver' in window ? new ResizeObserver(mal) : null;
    ro?.observe(hero);
    window.addEventListener('scroll', rull, { passive: true });
    return () => {
      clearTimeout(ur);
      ro?.disconnect();
      window.removeEventListener('scroll', rull);
      cancelAnimationFrame(ramme);
    };
  }, []);

  return <span ref={ref} className="flom" aria-hidden="true" />;
};

export default Flom;
