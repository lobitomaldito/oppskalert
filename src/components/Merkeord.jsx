import { useEffect, useRef } from 'react';

/* Det store «oppskalert.» i heroen, bokstav for bokstav (1.12.2026).

   Bokstavene vokser der musepekeren er, som ikonene i en dokk: den
   nærmeste mest, naboene litt, og resten flytter seg til side så ingen
   overlapper. Det er navnet vist som noe du kan ta på. Uten mus går det
   en bølge gjennom ordet én gang når siden er lastet.

   Teksten i DOM-en er ordet én gang, skjult for øyet. Bokstavene som
   vises er pynt, tegnet med attr(), så ordet ikke står to ganger for
   skjermlesere og søkemotorer.

   Punktumet er et eget element og ikke tegnet i fonten, fordi Flom
   under vokser ut av akkurat det. */
const ORD = 'oppskalert';
const MAKS = 0.3; // hvor mye den nærmeste bokstaven vokser

const Merkeord = () => {
  const ref = useRef(null);

  useEffect(() => {
    const rot = ref.current;
    const hero = rot?.closest('section');
    if (!rot || !hero) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rad = rot.querySelector('.merkeord-bokstaver');
    const tegn = [...rad.children];
    let ramme = 0;

    const nullstill = () => { cancelAnimationFrame(ramme); tegn.forEach((el) => { el.style.transform = ''; }); };
    const flytt = (e) => {
      cancelAnimationFrame(ramme);
      ramme = requestAnimationFrame(() => {
        // offsetLeft og offsetWidth er layoutmål og påvirkes ikke av
        // transformene vi selv setter, så regnestykket blir stabilt.
        const boks = rad.getBoundingClientRect();
        const hoyde = boks.height;
        const rekkevidde = hoyde * 1.15;
        const dy = e.clientY - (boks.top + hoyde * 0.55);
        const skala = tegn.map((el) => {
          const dx = e.clientX - (boks.left + el.offsetLeft + el.offsetWidth / 2);
          const naer = Math.max(0, 1 - Math.hypot(dx, dy * 0.8) / rekkevidde);
          return 1 + MAKS * naer * naer;
        });
        const ekstra = tegn.map((el, i) => (skala[i] - 1) * el.offsetWidth);
        const sum = ekstra.reduce((a, b) => a + b, 0);
        let lop = -sum / 2;
        tegn.forEach((el, i) => {
          const x = lop + ekstra[i] / 2;
          lop += ekstra[i];
          el.style.transform = sum < 0.5 ? '' : `translateX(${x.toFixed(1)}px) scale(${skala[i].toFixed(3)})`;
        });
      });
    };
    hero.addEventListener('pointermove', flytt, { passive: true });
    hero.addEventListener('pointerleave', nullstill);
    return () => {
      hero.removeEventListener('pointermove', flytt);
      hero.removeEventListener('pointerleave', nullstill);
      nullstill();
    };
  }, []);

  return (
    <span ref={ref} className="merkeord">
      <span className="skjult">{ORD}.</span>
      <span className="merkeord-bokstaver" aria-hidden="true">
        {ORD.split('').map((b, i) => <span key={i} className="bokstav" data-b={b} style={{ '--i': i }} />)}
        <i className="merke-prikk" style={{ '--i': ORD.length }} />
      </span>
    </span>
  );
};

export default Merkeord;
