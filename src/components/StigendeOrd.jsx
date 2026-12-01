import { Fragment } from 'react';

/* Overskriftsord som stiger opp bak en maske når siden lastes (Aleksander
   25.11.2026: siden føltes livløs ved siden av vivr.no). Ren CSS, se
   .ord-maske i index.css, så markupen er den samme i den prerendrede
   HTML-en og i nettleseren, og teksten står der uten JavaScript.

   `start` er plassen til det første ordet, så to biter i samme overskrift
   (vanlig tekst og <em>) fortsetter samme rytme. Ord med myk bindestrek
   (&shy;) masker vi ikke: en inline-block kan ikke deles over to linjer,
   og da ville «Nettside­design» sprenge bredden på mobil.

   `prikk` (1.12.2026) pakker punktumet sist i teksten i .prikk-farge, så
   det løper gjennom fargene én gang. Teksten i DOM-en er uendret. */
const StigendeOrd = ({ tekst, start = 0, prikk = false }) => {
  if (typeof tekst !== 'string') return tekst;
  const ord = tekst.split(' ');
  return ord.map((w, i) => {
    const sist = prikk && i === ord.length - 1 && w.endsWith('.');
    return (
      <Fragment key={i}>
        {w.includes('­') ? w : (
          <span className="ord-maske">
            <span style={{ '--i': start + i }}>
              {sist ? <>{w.slice(0, -1)}<i className="prikk-farge">.</i></> : w}
            </span>
          </span>
        )}
        {i < ord.length - 1 && ' '}
      </Fragment>
    );
  });
};

export default StigendeOrd;
