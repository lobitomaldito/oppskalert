import { Link } from 'react-router-dom';
import { caser } from '../lib/demo-innhold';
import { prosjekter, ruter, toganger } from '../lib/site';
import { useReveal } from '../lib/useReveal';
import { PilHoyre, PilOpp } from './Ikon';
import GlareHover from './reactbits/GlareHover';

/* Seks kundesider som kort (1.12.2026). Erstatter raden som rullet under
   heroen: der var bildene pynt, her er hvert kort en lenke til casen, med
   den samme tittelen som står på case-siden.

   Bildene er de flate skjermbildene i public/websider, ikke mockupene med
   terrakotta bakgrunn, så fargen på kortene er kundens egen.

   Når kortene rulles inn, deles de ut fra en bunke midt i rutenettet og
   vokser til full størrelse, samme bevegelse som svermen i heroen. På
   mobil er det én rad som brukeren selv drar i, så ingenting ruller av
   seg selv og ingen pauseknapp trengs. */
/* Cécile Moroni først fra 1.12.2026 (Aleksander), Prana gikk ut for å holde
   seks kort. Hun har ingen case-side ennå, så kortet hennes lenker rett til
   siden, med setningen fra prosjekter i site.js. Får hun en case, tas den
   av seg selv. */
const UTVALG = ['cecile-moroni', 'alpha-negotiations', 'terapihusene', 'jakobsen-takst', 'lillebekk', 'woxen-hage'];
const kort = UTVALG.map((slug) => {
  const c = caser.find((x) => x.slug === slug);
  if (c) return { slug, tittel: c.tittel };
  const p = prosjekter.find((x) => x.slug === slug);
  return p?.url && { slug, tittel: p.tittel ?? p.navn, url: p.url };
}).filter(Boolean);

const Lenke = ({ c, children }) => (c.url
  ? <a href={c.url} target="_blank" rel="noopener">{children}</a>
  : <Link to={`/arbeid/${c.slug}`}>{children}</Link>);

const Eksempler = () => {
  const container = useReveal(80);
  return (
    <section ref={container} className="seksjon eksempler-seksjon farge-gronn">
      <div className="wrap">
        <div data-reveal className="seksjonstopp eksempler-topp inn">
          <h2>Kunder fra Kristiansand til <span className="ord-farge">Harstad</span></h2>
          <Link className="knapp knapp-tom" to={ruter.arbeid}>Se alt arbeidet <PilHoyre className="pil" /></Link>
        </div>
        <ul data-reveal className="eksempler inn">
          {kort.map((c, n) => (
            <li key={c.slug} className="eksempel" style={{ '--n': n }}>
              <Lenke c={c}>
                {/* Glansen som sveiper over bildet når musa går over, er
                    GlareHover fra React Bits. Merket «Se casen» kommer opp
                    samtidig. Begge er pynt: lenketeksten står under. */}
                <GlareHover className="eksempel-bilde" width="100%" borderRadius="clamp(1rem, 2vw, 1.5rem)" glareOpacity={0.3} glareSize={36}>
                  <img
                    src={`/websider/${c.slug}.webp`}
                    srcSet={toganger(`/websider/${c.slug}.webp`)}
                    alt=""
                    width="900"
                    height="563"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="eksempel-merke" aria-hidden="true">{c.url ? 'Se siden' : 'Se casen'} <PilOpp /></span>
                </GlareHover>
                <span className="eksempel-tekst">{c.tittel}</span>
              </Lenke>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Eksempler;
