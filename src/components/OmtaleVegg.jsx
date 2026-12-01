import { googleOmtaler } from '../lib/demo-innhold';
import { vurdering } from '../lib/site';
import { useReveal } from '../lib/useReveal';
import { GoogleG, PilOpp } from './Ikon';
import { Stjerner } from './Sitatkort';

/* Omtalene på forsiden som en vegg av fargede bobler (1.12.2026). De sto
   i tre kolonner som rullet av seg selv. Nå står de stille, og hver boble
   spretter inn fra hjørnet sitt når veggen rulles inn.

   Bare Google-omtalene vises her, fordi de kan etterprøves med lenken
   over. De direkte sitatene står fortsatt på /priser, i Sitatkort.

   Fargene går på rundgang. Rekka er lagt så to like aldri står ved siden
   av hverandre i tre kolonner. */
const FARGER = ['gul', 'bla', 'rosa', 'gronn', 'lilla', 'gul'];

const OmtaleVegg = () => {
  const container = useReveal(80);
  const score = vurdering && String(vurdering.score).replace('.', ',');
  return (
    <section ref={container} className="seksjon">
      <div className="wrap">
        <div data-reveal className="omtalevegg-topp inn">
          <div>
            <p className="etikett">Fra kundene</p>
            {vurdering && (
              <h2 className="omtalevegg-score">
                <span className="omtalevegg-tall">{score}</span>
                <span>
                  <Stjerner score={vurdering.score} />
                  <span className="omtalevegg-kilde">av 5 på <GoogleG /> {vurdering.kilde}</span>
                </span>
              </h2>
            )}
          </div>
          {vurdering?.url && (
            <a href={vurdering.url} target="_blank" rel="noopener noreferrer" className="knapp knapp-tom">
              Se omtalene på Google <PilOpp className="pil" />
              <span className="skjult"> (åpnes i ny fane)</span>
            </a>
          )}
        </div>
        <ul data-reveal className="omtalevegg inn">
          {googleOmtaler.map((o, n) => (
            <li key={o.navn} className={`boble farge-${FARGER[n % FARGER.length]}`} style={{ '--n': n }}>
              <blockquote>«{o.sitat}»</blockquote>
              <div className="sitat-kilde">
                <span className="initial" aria-hidden="true">
                  {o.navn.split(/[\s-]/).map((d) => d[0]).slice(0, 2).join('')}
                </span>
                <div>
                  <p className="navn">{o.navn}</p>
                  <p className="rolle">{o.rolle}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default OmtaleVegg;
