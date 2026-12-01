import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/* Et tall som teller opp fra null når det rulles inn (1.12.2026). Tar en
   tekst som «48 timer» og teller bare tallet først i teksten. Tekst uten
   tall står urørt.

   Teksten i HTML-en er alltid det ferdige tallet. Nullen settes først i
   nettleseren, og ikke i forhåndsrendringen (navigator.webdriver) eller
   med redusert bevegelse, så «0 timer» aldri havner i HTML-en Google
   leser. */
const TellOpp = ({ tekst }) => {
  const ref = useRef(null);
  // Bare hele tall med mellomrom etter. «4,9 av 5» skal stå urørt.
  const treff = /^(\d+)(\s.*)$/.exec(tekst);

  useEffect(() => {
    const el = ref.current;
    if (!el || !treff) return;
    if (navigator.webdriver) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const maal = Number(treff[1]);
    const teller = { v: 0 };
    el.textContent = '0';
    let tween;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      tween = gsap.to(teller, {
        v: maal, duration: 1.4, ease: 'power3.out',
        onUpdate: () => { el.textContent = String(Math.round(teller.v)); },
      });
    }, { threshold: 1 });
    io.observe(el);
    return () => { io.disconnect(); tween?.kill(); el.textContent = String(maal); };
  }, [treff]);

  if (!treff) return tekst;
  return <><span ref={ref} className="tell-opp">{treff[1]}</span>{treff[2]}</>;
};

export default TellOpp;
