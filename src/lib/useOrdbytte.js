import { useEffect, useRef, useState } from 'react';

/* Klokka bak ordbyttene (ByttOrd.jsx og overskriften i heroen). Går én
   runde gjennom `antall` ord og ender på det første, så bevegelsen varer
   under fem sekunder og WCAG 2.2.2 holder uten pauseknapp. Med redusert
   bevegelse står det første ordet stille.

   `vedLast` starter klokka når siden lastes. Ellers venter den til
   elementet på `ref` er helt synlig. `start` er ventetiden før første
   bytte, `hvile` er tiden hvert ord står. */
export function useOrdbytte(antall, { hvile = 2200, start = hvile, vedLast = false } = {}) {
  const [tilstand, setTilstand] = useState({ i: 0, forrige: null });
  const ref = useRef(null);

  useEffect(() => {
    if (antall < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ur;
    let naa = 0;
    let igjen = antall;
    const neste = () => {
      const forrige = naa;
      naa = (naa + 1) % antall;
      setTilstand({ i: naa, forrige });
      igjen -= 1;
      if (igjen > 0) ur = setTimeout(neste, hvile);
    };
    if (vedLast) {
      ur = setTimeout(neste, start);
      return () => clearTimeout(ur);
    }
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      ur = setTimeout(neste, start);
    }, { threshold: 1 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(ur); };
  }, [antall, hvile, start, vedLast]);

  return [ref, tilstand];
}
