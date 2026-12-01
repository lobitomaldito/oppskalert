import { Link } from 'react-router-dom';
import { caser } from '../lib/demo-innhold';
import { ruter, toganger } from '../lib/site';
import { useReveal } from '../lib/useReveal';
import { PilHoyre } from './Ikon';

/* Seks kundesider som kort (1.12.2026). Erstatter raden som rullet under
   heroen: der var bildene pynt, her er hvert kort en lenke til casen, med
   den samme tittelen som står på case-siden.

   Bildene er de flate skjermbildene i public/websider, ikke mockupene med
   terrakotta bakgrunn, så fargen på kortene er kundens egen.

   Når kortene rulles inn, deles de ut fra en bunke midt i rutenettet og
   vokser til full størrelse, samme bevegelse som svermen i heroen. På
   mobil er det én rad som brukeren selv drar i, så ingenting ruller av
   seg selv og ingen pauseknapp trengs. */
const UTVALG = ['prana-yoga', 'woxen-hage', 'jakobsen-takst', 'progressive-diplomacy', 'steinar-husby', 'terapihusene'];
const kort = UTVALG.map((slug) => caser.find((c) => c.slug === slug)).filter(Boolean);

const Eksempler = () => {
  const container = useReveal(80);
  return (
    <section ref={container} className="seksjon farge-gronn">
      <div className="wrap">
        <div data-reveal className="seksjonstopp eksempler-topp inn">
          <h2>Sider som er ute og <span className="ord-farge">jobber</span></h2>
          <Link className="knapp knapp-tom" to={ruter.arbeid}>Se alt jeg har laget <PilHoyre className="pil" /></Link>
        </div>
        <ul data-reveal className="eksempler inn">
          {kort.map((c, n) => (
            <li key={c.slug} className="eksempel" style={{ '--n': n }}>
              <Link to={`/arbeid/${c.slug}`}>
                <img
                  src={`/websider/${c.slug}.webp`}
                  srcSet={toganger(`/websider/${c.slug}.webp`)}
                  alt=""
                  width="900"
                  height="563"
                  loading="lazy"
                  decoding="async"
                />
                <span className="eksempel-tekst">{c.tittel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Eksempler;
