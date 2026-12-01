import { useEffect, useRef, useState } from 'react';

/* Ett ord i en overskrift som byttes ut, og fargen følger ordet
   (1.12.2026). `ord` er en liste med [tekst, farge], der fargen er navnet
   på en -ord-token i index.css: bla, oransje, gronn eller lilla.

   Byttet starter når ordet er helt synlig, går én runde og ender på det
   første ordet. To ord tar under fem sekunder, så WCAG 2.2.2 holder uten
   pauseknapp. Med redusert bevegelse står det første ordet stille.

   Teksten i DOM-en er én setning med alle ordene («Google og ChatGPT»),
   og den er det skjermlesere og søkemotorer leser. Ordene som vises er
   pynt, tegnet med attr() i CSS, så de ikke dobles i teksten.

   Send `ord` som en konstant utenfor komponenten. Et array skrevet rett i
   JSX er nytt ved hver render og starter effekten på nytt. */
const ByttOrd = ({ ord, hvile = 2200 }) => {
  const [tilstand, setTilstand] = useState({ i: 0, forrige: null });
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || ord.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    let ur;
    let naa = 0;
    let igjen = ord.length;
    const neste = () => {
      const forrige = naa;
      naa = (naa + 1) % ord.length;
      setTilstand({ i: naa, forrige });
      igjen -= 1;
      if (igjen > 0) ur = setTimeout(neste, hvile);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      ur = setTimeout(neste, hvile);
    }, { threshold: 1 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(ur); };
  }, [ord, hvile]);

  const { i, forrige } = tilstand;
  return (
    <span ref={ref} className={forrige === null ? 'bytt bytt-start' : 'bytt'}>
      <span className="skjult">{ord.map(([tekst]) => tekst).join(' og ')}</span>
      <span className="bytt-vindu" aria-hidden="true">
        {ord.map(([tekst, farge], k) => {
          const rolle = k === i ? ' er-inne' : k === forrige ? ' er-ute' : '';
          return (
            <span
              key={tekst}
              data-ord={tekst}
              className={`bytt-ord${rolle}`}
              style={{ color: `var(--${farge}-ord)` }}
            />
          );
        })}
      </span>
    </span>
  );
};

export default ByttOrd;
