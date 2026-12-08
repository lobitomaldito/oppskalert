import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { Shell } from '../components/Layout';
import { useReveal } from '../lib/useReveal';
import { caser, omtaleForCase } from '../lib/demo-innhold';
import { prosjekter, toganger, lagBrodsmuleSchema } from '../lib/site';
import { PilOpp } from '../components/Ikon';
import Film from '../components/Film';
import JaTakkPopup, { jaTakkK } from '../components/JaTakkPopup';

/* Casesiden er ordrett fra studio-mal-demoen (mal3.src.html, byggCase-
   funksjonen rundt linje 1465), portet til React i stedet for innerHTML.
   Alle casene bruker samme mal, så de ikke kan skli fra hverandre
   når innholdet i demo-innhold.js endres.

   utfordring.a og losning.a kan inneholde <b>-tagger (demoen har dem for
   å utheve ett ord per avsnitt). De rendres med dangerouslySetInnerHTML,
   trygt her fordi strengene er våre egne konstanter i demo-innhold.js,
   ikke noe som kommer fra en bruker eller et CMS. */

/* Google klipper en meta-beskrivelse et sted rundt 155-160 tegn. Ingressene
   i demo-innhold.js er skrevet lengre enn det for å fungere som brødtekst
   i .casetopp, så SEO-beskrivelsen kuttes her i stedet for å dupliseres
   som en egen kortere tekst noen kan glemme å oppdatere sammen med den. */
const kuttBeskrivelse = (tekst) => {
  if (tekst.length <= 155) return tekst;
  const kutt = tekst.slice(0, 155);
  const sisteMellomrom = kutt.lastIndexOf(' ');
  return `${kutt.slice(0, sisteMellomrom > 0 ? sisteMellomrom : 155).trimEnd()}…`;
};

/* Før og etter. Vises bare for caser som har `forEtter` i
   demo-innhold.js, altså der den gamle siden faktisk er målt.

   Ikke en <table>. Tre kolonner med lange sitater blir uleselige på
   390 px, og en tabell som rulles sidelengs gjemmer «Ny side» utenfor
   skjermen. Hver rad er derfor et listepunkt som står i tre kolonner på
   bred skjerm og stables på smal. Merkelappene «Gammel side» og «Ny side»
   ligger i hver celle: synlige på mobil, skjult for øyet på bred skjerm
   der kolonnehodet gjør jobben, og alltid lest opp av en skjermleser.

   Bildene står stille med vilje. De to skal sammenlignes, og to rammer
   som ruller i hver sin takt kan ikke sammenlignes. */
const Forside = ({ domene, src, srcSet, alt, tekst }) => (
  <figure>
    <div className="ramme">
      <div className="ramme-topp">
        <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
        <p>{domene}</p>
      </div>
      <div className="ramme-vindu stille">
        <img src={src} srcSet={srcSet} alt={alt} loading="lazy" width="720" height="540" />
      </div>
    </div>
    <figcaption>{tekst}</figcaption>
  </figure>
);

const ForEtter = ({ data, prosjekt }) => (
  <section className="seksjon">
    <div className="wrap casedel" data-reveal>
      <h2>Før og etter</h2>
      <div className="foretter">
        {data.for && (
          <div className="foretter-bilder">
            <Forside
              domene={prosjekt.domene}
              src={data.for.bilde}
              srcSet={toganger(data.for.bilde)}
              alt={`Den gamle forsiden til ${prosjekt.navn}`}
              tekst={`Før, ${data.for.tatt}`}
            />
            <Forside
              domene={prosjekt.domene}
              src={prosjekt.full}
              srcSet={toganger(prosjekt.full)}
              alt={`Den nye forsiden til ${prosjekt.navn}`}
              tekst="Nå"
            />
          </div>
        )}
        <div className="foretter-rader">
          <p className="foretter-hode" aria-hidden="true">
            <span>Punkt</span><span>Gammel side</span><span>Ny side</span>
          </p>
          <ul>
            {data.rader.map((rad) => (
              <li key={rad.punkt}>
                <div>
                  <h3>{rad.punkt}</h3>
                  <p>{rad.hvorfor}</p>
                </div>
                <p className="for"><span>Gammel side: </span>{rad.for}</p>
                <p className="na"><span>Ny side: </span>{rad.na}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="foretter-kilde">{data.kilde}</p>
      </div>
    </div>
  </section>
);

const IkkeFunnet = () => (
  <Shell>
    <SEO
      title="Fant ikke siden"
      description="Denne casen finnes ikke, eller er flyttet."
      noindex
    />
    <div className="wrap sidetopp">
      <p className="etikett">Arbeid</p>
      <h1>Fant ikke denne siden.</h1>
      <p style={{ marginTop: '1.25rem' }}>
        <Link to="/arbeid">Tilbake til arbeid</Link>
      </p>
    </div>
  </Shell>
);

const CasePage = () => {
  const { slug } = useParams();
  const container = useReveal(80);
  const indeks = caser.findIndex((c) => c.slug === slug);

  if (indeks === -1) return <IkkeFunnet />;

  const c = caser[indeks];
  const finnProsjekt = (slug) => prosjekter.find((rad) => rad.slug === slug);
  const prosjekt = finnProsjekt(c.slug);
  const neste = caser[(indeks + 1) % caser.length];
  const nesteProsjekt = finnProsjekt(neste.slug);
  if (!prosjekt) return <IkkeFunnet />;
  const canonical = `https://oppskalert.no/arbeid/${c.slug}`;
  const omtale = omtaleForCase(c.slug);

  return (
    <Shell>
      <SEO
        title={c.tittel}
        description={kuttBeskrivelse(c.ingress)}
        canonical={canonical}
        jsonLd={lagBrodsmuleSchema([
          { navn: 'Arbeid', rute: '/arbeid' },
          { navn: prosjekt.navn, rute: `/arbeid/${c.slug}` },
        ])}
      />

      <div ref={container}>
        <section className="wrap sidetopp casehode">
          <nav className="brodsmuler" aria-label="Brødsmuler" data-reveal>
            <Link to="/">Forside</Link>
            <span aria-hidden="true">/</span>
            <Link to="/arbeid">Arbeid</Link>
            <span aria-hidden="true">/</span>
            <span>{prosjekt.navn}</span>
          </nav>
          <div className="casetopp">
            <h1 data-reveal>{c.tittel}</h1>
            <p className="ingress" data-reveal>{c.ingress}</p>
          </div>
        </section>

        <section className="hvit">
          <div className="wrap seksjon casebilde">
            <div className="caseramme" data-reveal>
              <article className="arbeid">
                <div className="ramme">
                  <div className="ramme-topp">
                    <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
                    <p>{prosjekt.domene}</p>
                  </div>
                  <div className="ramme-vindu">
                    {/* Med `film` ruller bildet og filmen sammen i .rull, og
                        filmen dekker toppen av skjermbildet (samme 1280 px
                        bredde, så den treffer på pikselen). */}
                    <div className={prosjekt.film ? 'rull' : undefined} style={prosjekt.film ? { '--til': prosjekt.til, animationDuration: '38s' } : undefined}>
                      <img
                        src={prosjekt.full}
                        srcSet={toganger(prosjekt.full)}
                        alt={`Nettsiden til ${prosjekt.navn}`}
                        loading="lazy"
                        width="620"
                        height="2422"
                        style={prosjekt.film ? undefined : { '--til': prosjekt.til, animationDuration: '38s' }}
                      />
                      {prosjekt.film && <Film className="ramme-film" src={prosjekt.film} width="960" height="750" />}
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="fakta" data-reveal style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
              <div>
                <h2>Dette gjorde jeg</h2>
                <ul>
                  {c.gjort.map((punkt) => <li key={punkt}>{punkt}</li>)}
                </ul>
              </div>
              <div>
                <h2>Teknologi</h2>
                <ul>
                  {c.tek.map((punkt) => <li key={punkt}>{punkt}</li>)}
                </ul>
              </div>
              <div>
                <h2>Besøk nettstedet</h2>
                <ul>
                  <li>
                    <a href={`https://${prosjekt.domene}`} target="_blank" rel="noopener noreferrer">
                      {prosjekt.domene}<span className="skjult"> (åpner i ny fane)</span> ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="seksjon">
          <div className="wrap casedel" data-reveal>
            <h2>{c.utfordring.t}</h2>
            <div className="brod">
              {c.utfordring.a.map((avsnitt, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: avsnitt }} />
              ))}
            </div>
          </div>
        </section>

        <section className="hvit">
          <div className="wrap seksjon casedel" data-reveal>
            <h2>{c.losning.t}</h2>
            <div className="brod">
              {c.losning.a.map((avsnitt, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: avsnitt }} />
              ))}
            </div>
          </div>
        </section>

        {c.forEtter && <ForEtter data={c.forEtter} prosjekt={prosjekt} />}

        {/* Omtalen står her, etter løsningen og før neste-lenken, fordi
            det er punktet der leseren nettopp har lest hva som ble gjort
            og lurer på om det stemmer. To caser har en omtale i
            dag. De andre viser ingenting her, heller enn en tom
            ramme eller et sitat fra et annet prosjekt.

            Ingen Review-oppmerking. Google regner vurderinger en
            virksomhet publiserer om seg selv som self-serving og viser
            dem ikke som stjerner uansett, og site.js advarer allerede
            mot å prøve. Sitatet står her for leseren, ikke for roboten.

            Merk at blokken ikke bruker .casedel, som resten av seksjonene
            over gjør. Den klassen er et todelt rutenett (15rem
            etikettkolonne + resten), og en figur som eneste barn havner i
            den smale kolonnen og blir 240 px bred. */}
        {omtale && (
          <section className="seksjon pt-0">
            <div className="wrap" data-reveal>
              <figure className="max-w-[46rem] border-t border-room-ink/15 pt-9">
                <blockquote className="font-display font-light text-[clamp(1.4rem,3vw,1.9rem)] leading-[1.25] tracking-[-0.015em]">
                  «{omtale.sitat}»
                </blockquote>
                <figcaption className="font-body text-sm text-room-ink/70 mt-5">
                  <span className="font-sans font-bold text-room-ink">{omtale.navn}</span>
                  {omtale.rolle ? `, ${omtale.rolle}` : ''}
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        <section className="wrap" style={{ paddingBottom: 'var(--luft)' }}>
          <div className="casebunn">
            <Link className="knapp" to="/kontakt">
              Vil du ha noe lignende? <PilOpp className="pil" />
            </Link>
            <Link className="etikett" to={`/arbeid/${neste.slug}`}>
              Neste: {nesteProsjekt.navn} →
            </Link>
          </div>
        </section>
      </div>
      {/* Kom de fra mailen via /arbeid, har de åpnet et eksempel: popupen kan komme her. */}
      {jaTakkK(null) && <JaTakkPopup k={jaTakkK(null)} utforsket />}
    </Shell>
  );
};

export default CasePage;
