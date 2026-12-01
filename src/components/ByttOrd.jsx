import { useOrdbytte } from '../lib/useOrdbytte';

/* Ett ord i en overskrift som byttes ut, og fargen følger ordet
   (1.12.2026). `ord` er en liste med [tekst, farge], der fargen er navnet
   på en -ord-token i index.css: bla, oransje, gronn eller lilla.

   Byttet starter når ordet er helt synlig, går én runde og ender på det
   første ordet, se useOrdbytte.

   Teksten i DOM-en er én setning med alle ordene («Google og ChatGPT»),
   og den er det skjermlesere og søkemotorer leser. Ordene som vises er
   pynt, tegnet med attr() i CSS, så de ikke dobles i teksten. */
const ByttOrd = ({ ord, hvile = 2200 }) => {
  const [ref, { i, forrige }] = useOrdbytte(ord.length, { hvile });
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
