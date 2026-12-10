import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import SEO from '../components/SEO';
import StigendeOrd from '../components/StigendeOrd';
import { Shell } from '../components/Layout';
import Utkastvelger from '../components/Utkastvelger';
import { ArbeidSeksjon } from '../components/Arbeider';
import { Modell, PrisKort, PrisRad } from '../components/Priser';
import Sitatkort from '../components/Sitatkort';
import { track } from '../lib/analytics';
import { lagFaqSchema, prisNotat, prismodeller, leieTilEie, driftNivaer, driftNotat, ruter, vekstProdukter, vekstSammen, vekstNotat, vekstMaal } from '../lib/site';
import { sporsmal } from '../lib/demo-innhold';

/* Skjemaet bygges av nøyaktig de spørsmålene som vises lenger nede på
   siden. Google krever at FAQPage beskriver synlig innhold, så et skjema
   som lister andre spørsmål enn leseren ser er en reell risiko, ikke en
   formalitet.

   Fram til 19. august 2026 pekte denne på prisSporsmal i site.js, en egen
   søkeordsrettet liste. Den lista vises nå på /vanlige-sporsmal i stedet,
   med sitt eget skjema, så det er fortsatt to ulike FAQPage-sett på to
   URLer. Det var hele poenget med å skille dem 13. august: identiske
   skjemaer på to ruter gjør at Google beholder bare den ene. */

const prisFaqSchema = lagFaqSchema(sporsmal.map(([q, a]) => ({ q, a })));

const priserSchema = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Oppskalert prismodeller',
  itemListElement: [...prismodeller, leieTilEie, ...vekstProdukter].map((p) => ({
    '@type': 'Offer',
    name: p.navn,
    description: p.tagline || p.tekst,
    price: p.fra.replace(/\s/g, ''),
    priceCurrency: 'NOK',
    url: 'https://oppskalert.no/priser',
  })),
};

/* Sammenligningen svarer på det ene spørsmålet prismodellene ikke gjør
   alene: hva er egentlig forskjellen, rad for rad. */
const rader = [
  ['Gratis utkast før du bestemmer deg', true, true, true],
  ['Sider', 'Alle du har i dag', 'Alle du har i dag', 'Alle du har i dag'],
  ['Håndbygd nettside, uten tunge plugins', true, true, true],
  ['Søkemotor-grunnoppsett, gamle adresser sendes videre', true, true, true],
  ['Søkeordsjekk for bransjen din', false, true, true],
  ['Tekstene skrevet om for Google og AI-søk', false, true, true],
  ['Interaktive moduler: priskalkulator, booking', false, false, true],
  ['SEO med månedlig rapport', false, false, 'Tre måneder'],
  ['Admin-panel, endre tekst og bilder selv', true, true, true],
  ['Du eier siden', true, true, true],
  ['Hosting og sikker forbindelse', true, true, true],
  ['Serviceavtale: endringer, backup og support', '550 kr/mnd', '550 kr/mnd', 'Med i tre måneder, så 550 kr/mnd'],
  ['Betaling', 'Én faktura, eller 990 kr/mnd i 12 mnd', 'Én faktura, eller 1 940 kr/mnd i 12 mnd', 'Én faktura, eller fra 2 690 kr/mnd i 12 mnd'],
];

const Celle = ({ v }) => {
  if (v === true) return <Check className="w-4 h-4 text-room-ink mx-auto" aria-label="Inkludert" />;
  if (v === false) return <Minus className="w-4 h-4 text-room-ink/40 mx-auto" aria-label="Ikke inkludert" />;
  return <span className="font-body text-xs text-room-ink/70">{v}</span>;
};

const Sammenligning = () => (
  <section className="seksjon">
    <div className="wrap">
      <div className="seksjonstopp inn">
        <p className="etikett">Sammenligning</p>
        <h2>Hva inngår i hvert nivå?</h2>
      </div>
      {/* På mobil er tabellen bredere enn skjermen. Radnavnene står fast
          til venstre, og Synlig stikker halvveis inn som hint om å sveipe. */}
      <p className="md:hidden font-body text-sm text-room-ink/70 mb-3" aria-hidden="true">Sveip sidelengs for Synlig og Oppskaler →</p>
      <div className="inn overflow-x-auto rounded-kort border border-room-ink/15" style={{ '--d': '80ms' }}>
        <table className="w-full border-collapse min-w-[35.5rem] md:min-w-[42rem]">
          <caption className="sr-only">Sammenligning av Enkel, Synlig og Oppskaler</caption>
          <thead>
            <tr className="border-b border-room-ink/15 bg-room-ink/5">
              <th scope="col" className="sticky left-0 z-10 bg-room shadow-[inset_0_0_0_999px_rgb(var(--room-ink)/0.05)] border-r border-room-ink/10 md:static md:border-r-0 w-[8.5rem] md:w-auto text-left font-body text-xs uppercase tracking-widest text-room-ink/70 py-3.5 px-4 font-semibold">Inkludert</th>
              <th scope="col" className="font-sans font-bold text-sm py-3.5 px-4 w-[9rem]">Enkel</th>
              <th scope="col" className="font-sans font-bold text-sm py-3.5 px-4 w-[9rem] underline decoration-room-ink/40 underline-offset-4">Synlig</th>
              <th scope="col" className="font-sans font-bold text-sm py-3.5 px-4 w-[9rem]">Oppskaler</th>
            </tr>
          </thead>
          <tbody>
            {rader.map(([navn, a, b, c]) => (
              <tr key={navn} className="border-b border-room-ink/10 last:border-b-0">
                <th scope="row" className="sticky left-0 z-10 bg-room border-r border-room-ink/10 md:static md:border-r-0 text-left font-body text-[0.9rem] text-room-ink/70 py-3.5 px-4 font-normal">{navn}</th>
                <td className="text-center py-3.5 px-4"><Celle v={a} /></td>
                <td className="text-center py-3.5 px-4"><Celle v={b} /></td>
                <td className="text-center py-3.5 px-4"><Celle v={c} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="font-body text-sm text-room-ink/70 mt-6 max-w-[52rem]">
        Alle tre nivåene gjelder nye nettsider, og hva som skjer med Google, domenet og e-posten når du bytter, står på <Link to={ruter.nyNettside} className="text-room-ink underline underline-offset-4 decoration-room-ink/40 hover:decoration-room-ink transition-colors">ny nettside</Link>. Har du allerede en side som står der, er det drift du ser etter. Har du en eksisterende side du vil pusse opp, ta kontakt, så finner vi riktig løp for den.
      </p>
    </div>
  </section>
);

const PriserPage = () => (
  <Shell>
    <SEO
      title="Pris på nettside, fast og uten overraskelser"
      description="Pris på hjemmeside og nettside: alle sidene dine i nytt design 8 990 kr, med tekster skrevet for Google 15 900 kr, Oppskaler fra 24 900 kr. Hosting inkludert, fast pris og gratis utkast før du bestemmer deg."
      keywords={['nettside pris', 'pris på hjemmeside', 'hjemmesider pris', 'priser for hjemmeside']}
      canonical="https://oppskalert.no/priser"
      jsonLd={[prisFaqSchema, priserSchema]}
    />

    {/* Toppen fikk et bilde i høyre spalte 25.11.2026: på 1440 sto halve
        bredden tom (Aleksander: «kaldt og dødt og masse tomrom»). Pexels
        461064 med Prana-siden lagt inn på skjermen. */}
    <section className="wrap sidetopp sidetopp-med-bilde">
      <div>
        <p className="etikett inn">Priser</p>
        <h1><StigendeOrd tekst="Fast pris på nettside og drift." /></h1>
        <p className="inn" style={{ '--d': '140ms' }}>
          Du får en fast pris fra meg før jeg skriver en linje kode, og du ser utkastet
          innen 48 timer. Prisen endrer seg ikke underveis.
        </p>
      </div>
      <figure className="sidetopp-bilde">
        <img
          src="/mockup/pult-prana-900.webp"
          srcSet="/mockup/pult-prana-900.webp 900w, /mockup/pult-prana-1400.webp 1400w"
          sizes="(min-width: 64rem) 36rem, 100vw"
          width="900"
          height="675"
          alt="Nettsiden til Prana Yoga Studio på en laptop, sett ovenfra, med kaffe og en plante på pulten."
          fetchPriority="high"
        />
      </figure>
    </section>

    <section className="hvit">
      <div className="wrap seksjon">
        {/* «Tre nivåer / Enkel, Synlig eller Oppskaler» og lenkene til
            før-og-etter-casene er fjernet 26.11.2026 (Aleksander: kortene
            forklarer det selv). Overskriften står for skjermlesere. */}
        <h2 className="sr-only">Tre nivåer: Enkel, Synlig og Oppskaler</h2>
        {/* Kortene bygges fra prismodeller i site.js, og rendres av det
            samme Modell-kortet som forsiden. De hadde tidligere sin egen
            CSS-utgave her: serif-tall, punktumliste, ingen knapp. Samme
            data, to ulike produkter for den som så begge rutene. */}
        <PrisKort />
        {/* Samme lenke som under prisene på forsiden, men her hopper den bare
            ned til velgeren nederst på siden (12.11.2026). */}
        <a
          href="#bestill-demo"
          onClick={() => track('utkastvelger_lenke_fra_priser', { side: window.location.pathname })}
          className="mt-6 min-h-11 inline-flex items-center gap-1.5 font-sans font-bold text-sm text-room-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          Sjekk hvilken pakke som passer for deg <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
        {/* Leie til eie som eget kort fra 12.11.2026, ikke løs tekst under prisene. */}
        <div className="leie-kort">
          <p className="leie-kort-tittel">{leieTilEie.navn}</p>
          <p>{leieTilEie.tekst}</p>
        </div>
        <p className="font-body text-sm text-room-ink/70 mt-4 max-w-[52rem]">{prisNotat}</p>
        {/* Omtalene står ved prisene (tilbud/MAL.md 3e punkt 4), ordrett
            fra demo-innhold.js, samme kort som på forsiden. */}
        <div className="mt-12"><Sitatkort /></div>
      </div>
    </section>

    {/* SEO og annonser som egne avtaler, rett under nettsidepakkene
        (6.12.2026). Kortene er de samme Modell-kortene, og under dem står
        hva hver måned faktisk inneholder, steg for steg. Data i
        vekstProdukter i site.js. */}
    <section id="seo-og-annonser" className="seksjon">
      <div className="wrap">
        <div className="seksjonstopp inn">
          <p className="etikett">Etter lansering</p>
          <h2>SEO og annonser</h2>
          <p>{vekstMaal} To avtaler du kan ta hver for seg eller sammen, uten
          binding.</p>
        </div>
        <PrisRad className="lg:grid-cols-2 lg:max-w-[52rem]">
          {vekstProdukter.map((p) => (
            <Modell key={p.id} m={p} cta={p.cta} />
          ))}
        </PrisRad>
        <p className="inn mt-6 font-body text-[0.95rem] text-room-ink max-w-[52rem]">
          <b className="font-sans">{vekstSammen.tekst}: {vekstSammen.pris} kr/mnd</b>, {vekstSammen.spart} kr mindre
          enn hver for seg. Oppstarten på annonsene kommer i tillegg.
        </p>

        <div className="vekst-steg">
          {vekstProdukter.map((p) => (
            <div key={p.id} className="inn">
              <h3>Slik går {p.navn === 'Annonser' ? 'annonsene' : 'SEO-oppfølgingen'} for seg</h3>
              <ol>
                {p.steg.map(([tittel, tekst]) => (
                  <li key={tittel}><b>{tittel}</b><span>{tekst}</span></li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="font-body text-sm text-room-ink/70 mt-8 max-w-[52rem]">{vekstNotat}</p>
      </div>
    </section>

    {/* Serviceavtale og SEO sto under sammenligningen, langt nede på siden.
        Fra 12.11.2026 står de rett etter nettsideprisene (Aleksander: «seo og
        pris bare på priser undersiden langt nede»). */}
    <section id="seo-og-service" className="seksjon hvit">
      <div className="wrap">
        <div className="seksjonstopp inn">
          <p className="etikett">Etter lansering</p>
          <h2>Drift</h2>
          <p>Hosting og redigeringspanel er med i prisen på siden. Vil du heller at
          jeg gjør endringene og passer på siden, er det serviceavtalen. Ingen
          oppsigelsestid.</p>
        </div>
        {/* Samme kort som over, bare med driftsnivåenes egen knappetekst:
            «Få et gratis utkast» ville lovet et utkast av en driftsavtale. */}
        {/* Fire trinn fra 24.11.2026: to og to fra md, fire i linje fra xl. */}
        {/* SEO og annonser står i egen seksjon over fra 6.12.2026, så her
            er bare de to første trinnene. /drift viser fortsatt alle fire. */}
        <PrisRad className="lg:grid-cols-2 lg:max-w-[52rem]">
          {driftNivaer.filter((n) => n.id === 'inkludert' || n.id === 'service').map((n) => (
            <Modell key={n.id} m={n} cta={n.cta ?? `Velg ${n.navn}`} />
          ))}
        </PrisRad>
        <p className="font-body text-sm text-room-ink/70 mt-6 max-w-[52rem]">{driftNotat}</p>
      </div>
    </section>

    {/* Eksemplene står rett etter prisene: først hva det koster, så hva
        prisen kjøper. */}
    <ArbeidSeksjon hvit={false} kompakt />

    <Sammenligning />

    <section className="hvit">
      <div className="wrap seksjon">
        <div className="faq-rad">
          <div className="inn">
            <p className="etikett" style={{ marginBottom: '1.25rem' }}>Spørsmål</p>
            <h2>Greit å vite</h2>
            <p className="faq-intro">Er det noe jeg ikke har svart på, er det bare å{' '}
            <Link to={ruter.kontakt}>ta kontakt</Link>. Jeg svarer selv. Hva andre tar, og hvorfor prisene spriker, står i{' '}
            <Link to="/blogg/hva-koster-nettside">hva koster en nettside i Norge</Link>. Hva som skiller nivåene, med SEO, Google-profil og leie til eie, står på{' '}
            <Link to={`${ruter.priser}/hvilken-pakke`}>hvilken pakke som passer for deg</Link>.</p>
          </div>
          {/* Disse seks spørsmålene er studio-mal-demoens egne, ordrett fra
              demo-innhold.js, og FAQPage-skjemaet over bygges av nøyaktig
              den samme lista. Det er ikke en detalj: Google krever at
              FAQPage-strukturen beskriver det som faktisk står synlig på
              siden, og et skjema som lover andre spørsmål enn de leseren
              ser kan gi manuell straff eller at rik-resultatet droppes.
              Endrer du spørsmålene her, endres skjemaet av seg selv.

              De søkeordsrettede prisspørsmålene (prisSporsmal i site.js)
              ligger fortsatt ute på /vanlige-sporsmal med sitt eget skjema,
              så den SEO-verdien er ikke tapt, den er bare flyttet dit den
              faktisk vises. */}
          <div className="faq inn" style={{ '--d': '80ms' }}>
            {sporsmal.map(([q, a]) => (
              <details key={q}>
                <summary>{q} <span className="tegn" aria-hidden="true" /></summary>
                <p className="svar">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Utkastvelgeren erstatter DemoSkjema her også (12.11.2026, som på
        forsiden 11.11): fire spørsmål gir pakken og prisen før e-posten.
        Sporingen skiller sidene på path, som track() lagrer selv. */}
    <Utkastvelger />
  </Shell>
);

export default PriserPage;
