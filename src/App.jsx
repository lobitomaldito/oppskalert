import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from './components/SEO';
import { Shell } from './components/Layout';
import { Stjerner } from './components/Sitatkort';
import Priser from './components/Priser';
import ByttOrd from './components/ByttOrd';
import Sverm from './components/Sverm';
import Merkeord from './components/Merkeord';
import Flom from './components/Flom';
import Eksempler from './components/Eksempler';
import OmtaleVegg from './components/OmtaleVegg';
import Bestilling from './components/Bestilling';
import Chat from './components/Chat';
import TellOpp from './components/TellOpp';
import ClickSpark from './components/reactbits/ClickSpark';
import Magnet from './components/reactbits/Magnet';
import Utkastvelger from './components/Utkastvelger';
import { faqSchema, kontakt, ruter, vurdering } from './lib/site';
import { sporsmal } from './lib/demo-innhold';
import { useReveal } from './lib/useReveal';
import { useOrdbytte } from './lib/useOrdbytte';
import { SideVeksler, SokDemo } from './components/TjenesteBilder';
import { GoogleG, LinkedIn, PilHoyre, PilOpp } from './components/Ikon';
import { track } from './lib/analytics';

/* Studio-mal-forsiden, portert ord for ord fra demoen (mal3.src.html,
   linje 693 til 797, se inspirasjon/demo-studio-mal.md). Alt CSS ligger
   allerede i index.css, denne fila bygger bare den samme markupen i
   React. 26.10.2026 ble skallet hvitt etter Solid Media-retningen: sentrert
   hero med kundesidene i en rad under, og en Om meg-seksjon med portrett
   rett etter heroen.

   Forsiden følger demoens rekkefølge. Priser og skjemaet er de eneste
   tilleggene: prisen fordi den er det folk leter etter, skjemaet fordi
   det er hovedkonverteringen. Skjemaet skal alltid stå sist. Fra
   11.11.2026 er skjemaet Utkastvelger, de andre sidene har DemoSkjema.

   Tre seksjoner er bevisst tatt ut igjen etter at de først ble lagt til:
   - Hvorfor og Metode, fordi demoen ikke hadde dem. Metode lever videre
     på /metode, som er stedet folk leter etter den.
   - AI-avsnittet «Hvordan én person rekker dette på tre dager», fordi
     det brukte tolv linjer på å si det ett FAQ-spørsmål nå sier på to.
     Svaret ligger som «Hvorfor er prisen lavere enn hos andre?» i
     sporsmal, og de tre AI-tjenestene står fortsatt i tjenestekortene.

   Hver .inn-seksjon i demoen får sin egen useReveal(). [data-reveal] er det
   useReveal faktisk observerer, .inn er bare demoens egen visuelle
   klasse, begge trengs på samme element for at reveal skal virke og
   se riktig ut. */

/* Stjernescoren under knappen i heroen.

   Rendrer ingenting hvis `vurdering` er null, som den er inntil ekte tall
   er lagt inn. Se kommentaren over `vurdering` i site.js for hvorfor det
   er standarden og ikke en hardkodet femmer.

   Kilden står som en lenke, ikke som løs tekst. Det er poenget: en score
   uten et sted å etterprøve den er en påstand, og markedsføringsloven
   krever at den skal kunne dokumenteres. Lenken er dokumentasjonen.

   Stjernene er dekorative og skjult for skjermlesere, siden hele
   opplysningen allerede står i teksten ved siden av. Uten det leses
   «stjerne stjerne stjerne stjerne stjerne 5 av 5» opp. */
const Vurdering = () => {
  if (!vurdering) return null;
  // Norsk desimalskille er komma. 5 skal stå som «5», ikke «5,0».
  const score = Number.isInteger(vurdering.score)
    ? String(vurdering.score)
    : String(vurdering.score).replace('.', ',');
  return (
    <p data-reveal className="vurdering inn" style={{ '--d': '400ms' }}>
      <Stjerner score={vurdering.score} />
      <span>
        {score} av 5 på{' '}
        <a href={vurdering.url} target="_blank" rel="noopener noreferrer">
          <GoogleG /> {vurdering.kilde}
          <span className="skjult"> (åpnes i ny fane)</span>
        </a>
      </span>
    </p>
  );
};

/* Heroen (1.12.2026, Aleksander: noe helt nytt, mer om å oppskalere, og
   mindre oransje). Overskriften er merkenavnet brukt som det ordet det
   er: «Få bedriften oppskalert.» (Den het «Bedriften din, oppskalert.»
   først, som er engelsk setningsbygning.) Første linje er liten og byttes én
   runde når siden lastes. «oppskalert.» er gigantisk: ordet skaleres opp
   fra samme størrelse som linja over, og skifter sakte farge mellom blå,
   lilla og grønn. Rundt teksten står Sverm.

   «Bedriften» står først og sist fordi målet er løpende avtaler (SEO og
   synlighet), ikke bare én nettside. Etiketten over og avsnittet under
   sier hva det faktisk er, ellers kunne overskriften vært hvem som helst.

   Tilbudet som sto i H1 før («før du betaler en krone») står i avsnittet
   under, sammen med søkeordene «webdesign» og «hjemmeside», se SEO.md
   punkt 12. Teksten i DOM-en er én setning med alle tre ordene, og
   ordene som vises er pynt tegnet med attr(), som i ByttOrd.

   Modulkonstant, ellers starter klokka på nytt ved hver render. */
const HERO_ORD = ['bedriften', 'nettsiden', 'synligheten'];

const Hero = () => {
  const container = useReveal(100);
  const [, { i, forrige }] = useOrdbytte(HERO_ORD.length, { vedLast: true, start: 2800, hvile: 1500 });
  return (
    <section ref={container} className="hero hero-ny farge-bla">
      <Flom />
      <Sverm />
      <div className="wrap hero-tekst">
        <p data-reveal className="etikett hero-etikett inn" style={{ '--d': '60ms' }}>Webdesign for bedrifter</p>
        <h1 className={forrige === null ? 'tittel-ny bytt-start' : 'tittel-ny'}>
          <span className="skjult">Få bedriften, nettsiden og synligheten</span>
          <span className="bytt-vindu tittel-bytt" aria-hidden="true">
            {HERO_ORD.map((tekst, k) => (
              <span
                key={tekst}
                data-ord={`Få ${tekst}`}
                className={`bytt-ord${k === i ? ' er-inne' : k === forrige ? ' er-ute' : ''}`}
              />
            ))}
          </span>{' '}
          <span className="tittel-merke"><Merkeord /></span>
        </h1>
        <p data-reveal className="inn" style={{ '--d': '220ms' }}>
          Oppskalert er et lite webbyrå som hjelper småbedrifter i hele Norge
          å få flere kunder. Jeg står for webdesign og hjemmeside, og sørger for at kundene finner deg
          på Google og i AI-søk.
        </p>
        <div data-reveal className="hero-handling inn" style={{ '--d': '320ms' }}>
          {/* Knappen trekkes litt mot musepekeren (Magnet fra React Bits).
              Virker ikke på berøring og står stille med redusert bevegelse. */}
          {/* Ni av ti som kommer hit har fått en mail fra meg og vil se
              pris og arbeid før de svarer (Aleksander 1.12.2026). Derfor
              går knappene dit, og kontakt står i toppmenyen. */}
          <Magnet padding={50} magnetStrength={3}>
            <Link className="knapp" to={ruter.arbeid}>Se arbeidet <PilOpp className="pil" /></Link>
          </Magnet>
          <a className="knapp knapp-tom" href="#priser">Se priser</a>
        </div>
        {/* Ansiktet bak siden, rett under knappene. Fra 1.12.2026 står
            han som ansvarlig, ikke som den som tar telefonen: forsiden skal
            vise et etablert firma, se kommentaren over FAKTA. */}
        <p data-reveal className="hero-person inn" style={{ '--d': '400ms' }}>
          <img src="/founders/aleksander-160.webp" alt="" width="80" height="80" />
          <span><b>{kontakt.navn}</b> Grunnlegger. Ansvarlig for hvert prosjekt, fra plan til lansering.</span>
        </p>
        <Vurdering />
      </div>
    </section>
  );
};

/* Fire korte fakta under eksemplene. Fra 1.12.2026 er det bevis først:
   hvor mange som har valgt Oppskalert, og hva de sier. Aleksander: siden
   gir nesten ingen henvendelser, jobben dens er førsteinntrykket, og to
   store kunder sa nei fordi firmaet er nytt. «48 timer til utkastet» sto
   først før, og er tatt ut av forsiden sammen med resten av
   gratis-utkast-tonen i heroen.

   21 er prospects med stage='sold' i ringeappen, talt 11.11.2026. Tallet
   oppdateres for hånd, og det skal være talt, aldri rundet opp. Det står
   også i avsnittet i heroen. */
const FAKTA = [
  ['21 bedrifter', 'har valgt Oppskalert'],
  vurdering && [`${String(vurdering.score).replace('.', ',')} av 5`, <>på <GoogleG /> {vurdering.kilde}</>],
  ['Fast pris', 'avtalt før jeg begynner'],
  ['Ingen binding', 'på noen av avtalene'],
].filter(Boolean);

const FaktaStripe = () => (
  <div className="wrap">
    <ul className="faktastripe">
      {FAKTA.map(([tall, tekst]) => (
        <li key={tall}><b><TellOpp tekst={tall} /></b> {tekst}</li>
      ))}
    </ul>
  </div>
);

/* Om meg. Portrettet i stort format ved siden av ett langt utsagn, der
   siste del er tonet ned i grått. Grepet er fra solidmedia.no («Bak alt
   vi leverer sitter …»): første halvdel er påstanden, andre halvdel er
   det den betyr for kunden. */
const OmMegSeksjon = () => {
  const container = useReveal(100);
  return (
    <section ref={container} className="seksjon farge-rosa">
      <div className="wrap ommeg">
        <figure data-reveal className="ommeg-bilde inn">
          <img src="/founders/aleksander.webp" alt={`${kontakt.navn}, som driver Oppskalert`} width="1792" height="2400" loading="lazy" />
        </figure>
        <div data-reveal className="inn" style={{ '--d': '100ms' }}>
          <p className="etikett">Om meg</p>
          <h2 className="utsagn">
            Jeg heter Aleksander MacKee og driver Oppskalert.{' '}
            <span>Den som planlegger prosjektet ditt, er den som bygger det og følger det opp etterpå.</span>
          </h2>
          <p className="ommeg-lenke">
            <Link className="knapp knapp-tom" to={ruter.om}>Mer om meg <PilHoyre className="pil" /></Link>
            <a
              className="knapp knapp-tom"
              href={kontakt.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('linkedin_clicked', { sted: 'forside' })}
            >
              <LinkedIn /> LinkedIn<span className="skjult"> (åpner i ny fane)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

/* «Kom i gang»-blokken som sto her (Arbeid / Pris / Prosess / Neste) er
   fjernet 17. oktober 2026. Den gjentok toppmenyen og skjøv de første
   kundesidene 1,6 skjermhøyder ned på mobil. */

/* To tjenester i grå kort. Chatbot og drift står som egne priskort rett
   under. Nettbutikk ble tatt ut av forsiden 26.10.2026 etter ønske fra
   Aleksander.

   26.11.2026: ikonruten er byttet mot et bilde av det kunden får, etter
   designjoy.co (referansen står i MANIFEST.md). Aleksander syntes kortene
   så generiske ut. Samme kveld ba han om bevegelse: «Ny nettside» bytter
   mellom de nyeste sidene, «Bli funnet på Google» skriver ut søk og viser
   treffet. Begge ligger i components/TjenesteBilder.jsx.

   `kort` vises alltid, `mer` først fra 40rem (regel 2). Teksten står her
   og ikke i `tjenester`, fordi den lista brukes på andre sider også. */
const TJENESTER_FORSIDE = [
  {
    navn: 'Ny nettside',
    til: ruter.nyNettside,
    kort: 'En side som forklarer hva du gjør og får folk til å ta kontakt.',
    mer: 'Ute på ditt eget domene på en til to uker.',
    bilde: <SideVeksler />,
  },
  {
    navn: 'Bli funnet på Google',
    til: ruter.seo,
    kort: 'Sidene skrives for det kundene dine søker etter.',
    mer: 'Da dukker du opp på Google og i ChatGPT.',
    bilde: <SokDemo />,
  },
];

/* Ordet sist i overskriften byttes én runde, og fargen følger ordet.
   Modulkonstant, se kommentaren i ByttOrd.jsx. Kortet under sier allerede
   «Google og i ChatGPT», så overskriften lover ikke noe nytt. */
const FUNNET_I = [['Google', 'bla'], ['ChatGPT', 'lilla']];

const TjenesteSeksjon = () => {
  const container = useReveal(80);
  return (
    <section ref={container} className="seksjon band farge-bla">
      <div className="wrap">
        <div data-reveal className="seksjonstopp inn">
          <h2>Flere kunder fra <ByttOrd ord={FUNNET_I} /></h2>
        </div>
        <ul data-reveal className="tjenester tjenester-forside inn" style={{ '--d': '80ms' }}>
          {TJENESTER_FORSIDE.map((t) => (
            <li key={t.navn} className="tjeneste">
              {t.bilde}
              <div className="tjeneste-tekst">
                <h3><Link className="tjeneste-lenke" to={t.til}>{t.navn}</Link></h3>
                <p>{t.kort} <span className="tjeneste-mer">{t.mer}</span></p>
                <span className="tjeneste-les" aria-hidden="true">Les mer <PilHoyre className="pil" /></span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/* Redigeringspanelet følger med i alle pakkene, men sto ingen steder på
   forsiden. Opptaket er tatt lokalt med `oppskalert-admin dev` på
   Jakobsen-prosjektet, så ingen endring nådde kundens ekte side.
   Videoen spilles bare mens den er synlig, og står stille med kontroller
   ved prefers-reduced-motion. */
const RedigeringSeksjon = () => {
  const container = useReveal(80);
  const video = useRef(null);
  useEffect(() => {
    const v = video.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.controls = true; return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={container} className="seksjon band farge-lilla">
      <div className="wrap redigering">
        <div data-reveal className="seksjonstopp inn">
          <p className="etikett">Redigering</p>
          <h2>Du redigerer siden <span className="ord-farge">selv</span></h2>
          <p>Klikk på teksten du vil bytte, skriv det nye og trykk Publiser. Rundt ett minutt senere ser alle den nye versjonen.</p>
          <p>Du logger inn med en PIN-kode og redigerer rett på siden, slik kundene ser den. Priser, åpningstider, bilder og nye kundeomtaler bytter du uten å ringe meg.</p>
          <p>Redigeringspanelet følger med i alle pakkene. Vil du heller at jeg gjør endringene, dekker serviceavtalen det for 550 kr i måneden.</p>
        </div>
        <figure data-reveal className="inn" style={{ '--d': '80ms' }}>
          <div className="ramme">
            <div className="ramme-topp">
              <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
              <p>jtob.no</p>
            </div>
            <video
              ref={video}
              className="ramme-video"
              poster="/redigering/jakobsen-redigering.webp"
              width="960"
              height="660"
              muted
              loop
              playsInline
              preload="none"
              aria-label="Opptak av redigeringspanelet: prisen i et tjenestekort markeres, skrives om og publiseres."
            >
              {/* Utsnitt for mobil: hele vinduet på 390 px gjør teksten i
                  opptaket uleselig, så mobil får bare kortet og panelet. */}
              <source src="/redigering/jakobsen-redigering-mobil.mp4" type="video/mp4" media="(max-width: 40rem)" />
              <source src="/redigering/jakobsen-redigering.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption>Redigeringspanelet på siden til Jakobsen Takst &amp; Bygg i Harstad.</figcaption>
        </figure>
      </div>
    </section>
  );
};

const FaqSeksjon = () => {
  const container = useReveal(80);
  return (
    <section ref={container} className="hvit farge-gul">
      <div className="wrap seksjon">
        <div className="faq-rad">
          <div data-reveal className="inn">
            <p className="etikett" style={{ marginBottom: '1.25rem' }}>Spørsmål</p>
            <h2>Greit å vite</h2>
            <p className="faq-intro">Er det noe jeg ikke har svart på, er det bare å{' '}
            <Link to={ruter.kontakt}>ta kontakt</Link>. Jeg svarer selv.</p>
          </div>
          <div data-reveal className="faq inn" style={{ '--d': '80ms' }}>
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
  );
};

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Oppskalert',
  image: 'https://oppskalert.no/oppskalert%20fav.png',
  description: 'Webdesign og nye nettsider for norske bedrifter, til fast pris. Du ser et gratis utkast før du betaler.',
  url: 'https://oppskalert.no',
  telephone: kontakt.tel,
  founder: { '@type': 'Person', name: kontakt.navn, url: 'https://oppskalert.no/om', sameAs: [kontakt.linkedin] },
  /* Ingen kundeadresse (Aleksander 11.12.2026): Oppskalert tar ikke imot
     kunder noe sted, så gateadresse og koordinater er tatt ut. Gateadressen
     her var også en annen enn den i Google-profilen. By og land står. */
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Oslo',
    addressCountry: 'NO',
  },
  /* areaServed og priceRange sto tidligere i en egen ProfessionalService på
     /webdesign-oslo. To URL-er som meldte seg som samme foretak på samme
     adresse delte de lokale signalene i to. Målt 24. august 2026 lå forsiden
     på 17,7 og /webdesign-oslo på 61,6 for «webdesign i oslo». Nodene er
     slått sammen her, der Google allerede rangerer foretaket.
     12.11.2026: hele landet. Viken ble oppløst i 2024, og arbeidet krever
     verken oppmøte eller kontor i nærheten. */
  areaServed: { '@type': 'Country', name: 'Norge' },
  priceRange: 'fra 8 990 kr',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
  /* Google-profilen, så AI-ene og Google knytter siden til samme foretak
     (SEO-revisjon 11.12.2026: sameAs pekte bare på siden selv). */
  sameAs: [vurdering.url],
};

/* Fargene til ClickSpark. Lerretet trenger ekte fargekoder, ikke
   CSS-variabler, så verdiene fra :root står her en gang til. */
const GNISTER = ['#4aa8f9', '#4bce82', '#ffdf7c', '#ff9e5f', '#9b6aef'];

/* Modulkonstant, ikke et array-literal i JSX. Ellers ser SEO-effekten
   en ny referanse ved hver render og kjører om igjen hver gang. */
const homeJsonLd = [homeSchema, faqSchema];

const Home = () => (
  <Shell utenBunnCta>
    {/* Tittel og beskrivelse er skrevet for søk, ikke for merkevare.
        «Nettsider som faktisk selger» er god copy og null søkevolum, så den
        lever videre som H1 i heroen i stedet. Se SEO.md punkt 4.

        Ordet «webdesign» kom inn 19. august 2026 etter måling i Search
        Console: forsiden rangerte allerede 12,0 på «webdesign bedrift»,
        12,7 på «webdesign firma» og 12,9 på «webdesigner oslo», med en
        title som ikke inneholdt ordet én eneste gang. Særskriving er ikke
        et alternativ, så preposisjonen bærer det: «webdesign for
        bedrifter». Se SEO.md punkt 12.

        «i Oslo» kom inn 24. august 2026 av samme grunn. Siste 28 dager sto
        forsiden på 17,7 for «webdesign i oslo» (47 visninger), 12,3 for
        «webdesigner oslo» (27 visninger) og 23,8 for «web designer oslo»
        (10 visninger), uten ordet Oslo i title én eneste gang. Landingssiden
        /webdesign-oslo, som har ordet i både title og H1, lå på 61,6 på det
        samme søket. Google har altså allerede valgt forsiden tre ganger, og
        halve førstesiden på «webdesign i Oslo» er byråenes rotdomener.
        Preposisjonen bærer også her, «for bedrifter i Oslo», aldri
        særskriving. 57 tegn med suffikset.

        «i Oslo» ut igjen 12. november 2026 (Aleksander). Search Console
        12.8 til 9.11: forsiden sto i snitt på 24,0 på Oslo-søk (235
        visninger, 0 klikk) og 12,2 på kjøpssøk uten by (576 visninger).
        87 % av de kommersielle visningene på hele nettstedet er søk uten by,
        og arbeidet selges i hele landet. /webdesign-oslo eier det lokale.
        «webdesign» og «hjemmeside» står nå i første avsnitt under H1, der
        «hjemmeside» (322 visninger, plass 12,8) manglet. */}
    <SEO
      title="Webdesign for bedrifter, til fast pris"
      description="Webbyrå for småbedrifter i hele Norge: webdesign og ny hjemmeside til fast pris fra 8 990 kr. Du ser et gratis utkast før du betaler en krone."
      keywords={['webdesign for bedrifter', 'webdesign firma', 'hjemmeside', 'hjemmeside til bedrift', 'nettside til fast pris']}
      canonical="https://oppskalert.no/"
      jsonLd={homeJsonLd}
    />
    {/* Hvert klikk på forsiden gir en liten sky av prikker i fargene
        (ClickSpark fra React Bits). Ren pynt, tegnet på et lerret som
        fjernes igjen, og dempet med redusert bevegelse. */}
    {/* height: auto med vilje. Komponenten setter height: 100 %, og det
        ble én skjermhøyde da siden manglet doctype, så bunnteksten havnet
        rett etter heroen. Innholdet skal bestemme høyden uansett. */}
    <ClickSpark sparkColor={GNISTER} shape="dot" sparkCount={10} sparkRadius={38} sparkWidth={4} duration={650} style={{ height: 'auto' }}>
    <Hero />
    {/* Rekkefølgen er lagt om 1.12.2026. Ni av ti besøkende kommer fra en
        kald mail og vil vite fire ting før de svarer: er han seriøs, hva
        tilbyr han, hva koster det, og hvem er han. Seksjonene står i den
        rekkefølgen: arbeid og tall, tjenester, priser, omtaler, om meg.
        Prosessen og redigeringen kommer etterpå.
        Ut av forsiden: trygghetsbåndet («Du eier siden»), som FAQ-en
        allerede svarer på, laptopen med Prana-siden og det store sitatet. */}
    <Eksempler />
    <FaktaStripe />
    <TjenesteSeksjon />
    <Priser visAlltidMed={false} />
    <OmtaleVegg />
    <OmMegSeksjon />
    <Bestilling />
    <RedigeringSeksjon />
    <FaqSeksjon />
    <div className="band farge-gronn"><Utkastvelger /></div>
    </ClickSpark>
    {/* Utenfor ClickSpark, så et klikk i chatten ikke gir prikker. */}
    <Chat />
  </Shell>
);

function App() {
  return <Home />;
}

export default App;
