// Én kilde til sannhet for navigasjon, priser, prosess, FAQ og portefølje.
// Sidene importerer herfra i stedet for å duplisere tekst. Det er slik
// "jeg"-tonen holder seg konsistent når innholdet ligger på fem ruter.

export const kontakt = {
  navn: 'Aleksander MacKee',
  telefon: '974 09 897',
  tel: '+4797409897',
  epost: 'team@oppskalert.no',
  linkedin: 'https://www.linkedin.com/in/aleks-mackee-bbba9120b/',
  orgnr: '935 067 049',
  sted: 'Oslo, Norge',
  morselskap: 'PotentialAIze AS',
};

export const ruter = {
  hjem: '/',
  arbeid: '/arbeid',
  priser: '/priser',
  metode: '/metode',
  om: '/om',
  kontakt: '/kontakt',
  blogg: '/blogg',
  drift: '/drift',
  sammenlign: '/sammenlign',
  sammenlignWix: '/sammenlign/wix',
  sammenlignWordpress: '/sammenlign/wordpress',
  seo: '/sokemotoroptimalisering',
  webdesignOslo: '/webdesign-oslo',
  nettsideDesign: '/nettside-design',
  nettsideBedrift: '/nettside-til-bedrift',
  nyNettside: '/ny-nettside',
  nettbutikk: '/lage-nettbutikk',
  personvern: '/personvern',
  nettsidesjekk: '/gratis-nettsidesjekk',
};

export const navLenker = [
  { label: 'Arbeid', to: ruter.arbeid },
  { label: 'Priser', to: ruter.priser },
  { label: 'SEO', to: ruter.seo },
  { label: 'Metode', to: ruter.metode },
  { label: 'Om meg', to: ruter.om },
  { label: 'Blogg', to: ruter.blogg },
];

/* ---------------------------------------------------------------
   PRISER. Tre nivåer. Tallene er plassholdere; endre dem her,
   så følger forsiden, prissiden og FAQ-en etter av seg selv.
   --------------------------------------------------------------- */
export const prisNotat = 'Alle priser er eks. mva. Du får alltid fast pris før jeg skriver en linje kode.';

/* Tre nivåer fra 4. november 2026 (var to fra 17. oktober). Enkel var én
   landingsside til 2. desember 2026. Fra da er Enkel forsiden og alle
   undersidene kunden har i dag, med søkemotor-grunnoppsett og videresending
   av gamle adresser (Aleksander: «det er liksom ingen som bare trenger
   forsiden»). Synlig er Enkel pluss søkeordsjekk og omskrevne tekster. Synlig (het Medium 4.–26. november og Komplett 17. oktober
   til 3. november) er alle sidene kunden har i dag, med tekstene skrevet
   om for Google og AI-søk. Oppskaler er Synlig
   pluss en lead-modul og tre måneder SEO, summert fra tilbud/MAL.md:
   6 990 + 4 900 + 3 900 + 3 x 1 490 = 20 260, rundet ned til 19 900.
   SEO gikk til 2 990 9. november 2026 (3 x 2 990 = 24 760).
   Ny stige fra 26.11.2026 (Aleksander 25.11.2026): 8 990, 15 900 og
   fra 24 900. Prutekundene tok mest tid, og noen leads syntes prisen var så
   lav at de ble skeptiske. Se tilbud/MAL.md.
   Oppskaler har «fra» og ingen makspris.
   Toppnivået het Komplett til 14. november 2026, da Aleksander byttet
   navn til Oppskaler.

   Hvert kort har en `verdi`: hva nivået gir kunden, uten fagord.

   Rekkefølgen på siden er billigste først, Enkel til venstre
   (Aleksander, 9. november 2026). I tilbud og på telefon gjelder
   fortsatt dyreste først, se tilbud/MAL.md 3e punkt 2.

   Leie til eie er ikke et eget kort, men en betalingsmåte. Fra 26.11.2026
   har alle tre nivåene den (`mnd` på hvert kort, vist med bryteren
   fast/månedlig): 990, 1 940 og fra 2 690 kr i 12 måneder. Synlig og
   Oppskaler har serviceavtalen inkludert det første året. Regelen fra
   MAL.md: over tre år skal leie koste 600 til 800 kr mer enn kjøp pluss
   serviceavtale (550 kr/mnd). Synlig 780, Oppskaler 780.
   Enkel er 990 uten serviceavtale fra 9.12.2026 (var 1 350 med):
   hosting og redigeringspanel er med, serviceavtalen er et tillegg.
   Endres et tall her, endres MAL.md også. */
export const prismodeller = [
  {
    id: 'enkel',
    navn: 'Enkel',
    merkelapp: 'Vis hva du gjør',
    fra: '8 990',
    mnd: '990',
    fast: true,
    enhet: 'kr',
    periode: 'fast pris, én gang',
    tagline: 'Alle sidene du har i dag, i nytt design og satt opp så Google kan lese dem.',
    verdi: 'Kundene ser hva du tilbyr og tar kontakt, på mobil og PC.',
    passerDeg: [
      'Du vil ha en ny og ryddig side',
      'Du er fornøyd med tekstene du har',
      'Du vil bli ferdig og videre',
    ],
    inkludert: [
      // Kortet: seks punkter (26.11.2026, var ni). Kart og mobilsjekk er
      // tatt ut; tabellen på /priser viser resten. Var «Én håndbygd
      // landingsside med kontaktskjema» til 2.12.2026.
      'Forsiden og alle undersidene du har i dag',
      'Satt opp så Google kan lese siden, og gamle adresser sendes videre',
      'Google-omtalene dine lagt inn på siden',
      'Eget redigeringspanel: endre tekst og bilder selv',
      'Hosting er med, du eier siden og domenet står i ditt navn',
      // Sto først og med «innen 48 timer» til 1.12.2026. Det er fortsatt
      // sant, men det er ikke det kundene velger på.
      'Du ser et utkast før du betaler noe',
    ],
    fremhevet: false,
  },
  {
    id: 'medium',
    navn: 'Synlig',
    merkelapp: 'Bli funnet på Google',
    fra: '15 900',
    mnd: '1 940',
    fast: true,
    enhet: 'kr',
    periode: 'fast pris, én gang',
    tagline: 'Alt i Enkel, med tekstene skrevet om for det kundene dine søker på.',
    verdi: 'Flere finner deg når de søker på det du gjør, uten at du betaler for annonser.',
    passerDeg: [
      'Du vil bli funnet når noen søker på det du gjør',
      'Du vil slippe å skrive tekstene selv',
    ],
    inkludert: [
      'Alt i Enkel, pluss:',
      'Søkeordsjekk: hva kundene dine faktisk skriver i Google',
      'Tekstene skrevet om for Google og AI-søk',
    ],
    fremhevet: true,
  },
  {
    id: 'komplett',
    navn: 'Oppskaler',
    merkelapp: 'Få flere henvendelser',
    fra: '24 900',
    mnd: '2 690',
    enhet: 'kr',
    periode: 'engangspris, fast før jeg begynner',
    tagline: 'Alt i Synlig, pluss et verktøy for henvendelser og tre måneder SEO.',
    verdi: 'Besøkende blir til henvendelser, og hver måned ser du hva som virker.',
    passerDeg: [
      'Du vil ha flere henvendelser fra siden',
      'Du vil se hva siden gir deg',
    ],
    inkludert: [
      'Alt i Synlig, pluss:',
      'Priskalkulator, booking eller et annet verktøy for henvendelser',
      'Rapport hver måned med vanlige ord, i tre måneder',
      'Sjekk av om ChatGPT og Google AI nevner deg',
      'Én ny side eller artikkel i måneden',
      'Retting av det rapporten finner',
    ],
    fremhevet: false,
  },
];

/* Leie til eie: grunnene til modellen står i git-historikken for denne
   fila (26. august og 9. oktober 2026). Kort fortalt: ingen binding, og
   filene blir kundens først når 12 måneder er betalt. Sier kunden opp
   før, gjør vi opp resten av byggesummen, eller siden tas ned når betalt
   periode er slutt. Drift og leie til eie skal aldri bære samme navn. */
export const leieTilEie = {
  navn: 'Leie til eie',
  fra: '990',
  enhet: 'kr/mnd',
  tekst: 'Vil du heller betale månedlig? Alle nivåene kan leies til eie: 0 kr i dag og fra 990 kr/mnd uten binding, og siden er din når tolv måneder er betalt. På Synlig og Oppskaler er serviceavtalen med det første året. På Enkel er hosting og redigeringspanel med, og serviceavtalen kan legges til for 550 kr/mnd.',
};

export const alltidMed = [
  'Eget design, håndkodet',
  'Optimalisert for mobil og desktop',
  'Synlig i Google, og i AI-søk',
  'Tekster ferdigskrevet',
  'Kontaktskjema',
  'Hosting, sikker forbindelse og domeneoppsett',
  'Google Analytics og Search Console',
  'Lynrask, uten tunge plugins',
];

/* ---------------------------------------------------------------
   DRIFT. Vedlikehold av en side som allerede står der, ikke en måte
   å få bygget en. Det er leie til eie over som bygger. Prisene her
   er den eneste kilden. /drift, forsidens Priser-kort og FAQ leser
   alle herfra, så en prisjustering skjer på ett sted.
   --------------------------------------------------------------- */
/* Fra 17. oktober 2026 er hosting med i prisen på alle sider jeg bygger
   (statiske sider på Vercel koster meg nesten ingenting per kunde, og 80
   kr/mnd var en årlig faktura kunden måtte ta stilling til). Grunndrift
   (149), Driftet av meg (690) og Prioritert (1 490) er erstattet av to
   tillegg: serviceavtale og SEO. Tallene står også i tilbud/MAL.md.
   Serviceavtalen gikk fra 450 til 550 kr/mnd 10. november 2026. Kunder
   med avtale eller tilbud fra før beholder 450. */
/* Fra 24. november 2026 er det fire trinn, hvert «alt i forrige, pluss»
   (tilbud/driftsstige-forslag.md og MAL.md). Første trinn koster 0: det
   som følger med alle sider jeg bygger. Ingen priser er endret. AI-assistent
   kommer som eget tillegg når prisen er satt. Les nivåene med id, ikke med
   plass i lista: klynger.js gjorde det før. */
export const driftNivaer = [
  {
    id: 'inkludert',
    navn: 'Med i prisen',
    fra: '0',
    fast: true,
    enhet: 'kr/mnd',
    periode: 'på alle sider jeg bygger',
    tagline: 'Du endrer selv i redigeringspanelet. Dette følger med siden.',
    inkludert: [
      'Hosting og sikker forbindelse (SSL)',
      'Redigeringspanel: bytt tekst og bilder selv',
      'Feil fra min side rettes gratis',
    ],
    cta: 'Få et gratis utkast',
    fremhevet: false,
  },
  {
    id: 'service',
    navn: 'Serviceavtale',
    fra: '550',
    fast: true,
    enhet: 'kr/mnd',
    periode: 'ingen binding',
    tagline: 'Jeg gjør endringene og passer på siden. Du sender en e-post.',
    inkludert: [
      'Alt som er med i prisen, pluss:',
      'Rimelige tekst- og bildeendringer, uten timeteller',
      'Backup og oppetidsovervåking',
      'Sikkerhets- og programvareoppdateringer',
      'Support direkte fra meg',
    ],
    fremhevet: false,
  },
  {
    id: 'seo',
    navn: 'SEO',
    fra: '2 990',
    enhet: 'kr/mnd',
    periode: 'etter omfang, ingen binding',
    tagline: 'For deg som vil bli funnet på flere søk, måned for måned.',
    inkludert: [
      'Alt i serviceavtalen, pluss:',
      'Månedlig rapport med vanlige ord: hvem som fant deg, og hvor mange som tok kontakt eller bestilte',
      'AI-sjekk: om ChatGPT og Google AI nevner deg',
      'En ny side eller artikkel i måneden',
      'Google Ads, med budsjettet i din egen konto',
      'Retting av det rapporten finner',
    ],
    fremhevet: true,
  },
  {
    id: 'annonser',
    navn: 'SEO og annonser',
    fra: '4 490',
    enhet: 'kr/mnd',
    periode: 'etter omfang, ingen binding',
    tagline: 'For deg som også vil ha henvendelser fra Facebook og Instagram.',
    inkludert: [
      'Alt i SEO, pluss:',
      'Nye Facebook- og Instagram-annonser hver måned',
      'Justering underveis og kort rapport om henvendelser',
      'Oppstart 2 990 kr: annonsekonto i ditt navn og plan for annonsene',
    ],
    fremhevet: false,
  },
];

export const driftNotat = 'Alle priser eks. mva. Ingen bindingstid, avslutt når du vil. Større ombygginger og nye sider avtales separat. Annonsebudsjettet betaler du selv, til Google og Meta.';

/* ---------------------------------------------------------------
   SEO OG ANNONSER på /priser (fra 6.12.2026, Aleksander: «ny priseksjon
   og 2 produkter som tilbyr ads og SEO oppfølging»). To avtaler hver for
   seg, med teksten om hva hver måned inneholder. Prisene er MAL.md sine:
   SEO fra 2 990 (Google Ads med når siden er vår), Facebook og Instagram
   2 990 i oppstart og 1 990 kr/mnd, begge 4 490. SEO-prisen og
   sammenprisen leses fra driftNivaer, så /drift og /priser ikke kan
   spriker. ID-ene er egne, fordi Modell bruker id i aria-controls.
   --------------------------------------------------------------- */
const driftPris = (id) => driftNivaer.find((n) => n.id === id).fra;

export const vekstProdukter = [
  {
    id: 'seo-oppfolging',
    navn: 'SEO-oppfølging',
    merkelapp: 'Bli funnet på Google og i AI-søk',
    fra: driftPris('seo'),
    enhet: 'kr/mnd',
    periode: 'omfang etter hva du vil bli funnet på, ingen binding',
    tagline: 'Jeg jobber med søk på siden din hver måned og viser deg hva det har gitt.',
    verdi: 'Flere finner deg når de søker etter det du gjør, der du holder til. Google-annonsene styrer jeg også, så du har én å spørre.',
    inkludert: [
      'Månedlig rapport med vanlige ord: hvor mange som fant deg, og hvor mange som tok kontakt eller bestilte',
      'AI-sjekk: fem spørsmål kundene dine stiller, sendt til ChatGPT og Google AI. Ble du nevnt, og hvem ble nevnt i stedet?',
      'En ny side eller artikkel i måneden, skrevet for det folk faktisk søker på',
      'Retting av det rapporten finner',
      'Google Ads satt opp og fulgt, med budsjettet i din egen konto',
      'Serviceavtalen er med: endringer, backup og support',
    ],
    steg: [
      ['Første måned', 'Jeg finner søkene som gir kunder i din bransje og ditt område, og sjekker hva Google og AI-søk ser på siden din i dag. Det er startpunktet hver rapport måles mot.'],
      ['Hver måned', 'En ny side eller artikkel, retting av det som holder siden nede, og justering av Google-annonsene etter hva som gir henvendelser.'],
      ['Rapporten', 'Hvor mange som fant deg, på hvilke søk, og hvor mange av dem som tok kontakt, booket eller bestilte. Og om ChatGPT og Google AI nevner deg. Skrevet så du kan lese den på to minutter.'],
    ],
    cta: 'Spør om SEO-oppfølging',
    fremhevet: true,
  },
  {
    id: 'annonser-meta',
    navn: 'Annonser',
    merkelapp: 'Henvendelser fra Facebook og Instagram',
    fra: '1 990',
    fast: true,
    enhet: 'kr/mnd',
    periode: 'oppstart 2 990 kr, ingen binding',
    tagline: 'Jeg lager, kjører og justerer annonsene. Du svarer på henvendelsene.',
    verdi: 'Folk i området ditt ser tilbudet ditt fra første uke, mens søkene bygger seg opp.',
    inkludert: [
      'Oppstart: annonsekonto i ditt navn, plan for hvilke tjenester og steder vi annonserer for, og de første annonsene',
      'Nye annonser hver måned, så de samme folkene ikke ser den samme annonsen igjen og igjen',
      'Det som ikke gir henvendelser, slås av underveis',
      'Kort rapport hver måned: hva annonsene kostet, og hvor mange som tok kontakt, booket eller bestilte',
      'Fast pris, aldri prosent av annonsebudsjettet',
    ],
    steg: [
      ['Oppstart', 'Jeg lager annonsekontoen i ditt navn, bestemmer sammen med deg hvilke tjenester og steder vi annonserer for, og lager de første annonsene. Kontoen er din, også om du slutter.'],
      ['Hver måned', 'Nye annonser, og pengene flyttes til det som gir henvendelser. Hvor mye du bruker på annonsene, bestemmer du selv.'],
      ['Rapporten', 'Hva annonsene kostet, hvor mange som tok kontakt, booket eller bestilte, hva hver henvendelse kostet, og hva jeg endrer neste måned.'],
    ],
    cta: 'Spør om annonser',
    fremhevet: false,
  },
];

/* Målet med de løpende avtalene, i én setning (Aleksander 6.12.2026:
   «videre vekst må fortelle resultater, hva målet er, økt trafikk og
   flere bookinger eller bestillinger»). Brukt i vekstpanelet på forsiden
   og i SEO og annonser på /priser. Ingen tall her før de er målt. */
export const vekstMaal = 'Målet er flere besøk fra Google og flere bookinger og bestillinger. Hver måned ser du tallene: hvor mange som fant deg, og hvor mange som tok kontakt, booket eller bestilte.';

export const vekstSammen = {
  pris: driftPris('annonser'),
  tekst: 'Begge sammen',
  spart: '490',
};

export const vekstNotat = 'Alle priser eks. mva. Ingen bindingstid, avslutt når du vil. Annonsebudsjettet betaler du selv, direkte til Google og Meta med ditt eget kort, så du ser hver krone i din egen konto. På sider for helse og terapi bruker jeg ikke Metas sporingskode: der måler jeg klikk på bestillingsknappen i stedet.';

/* Priskalkulatoren er fjernet 30. september 2026. Den regnet pris av
   sidetall, fem tillegg og hastepåslag, og hver variabel måtte legge noe
   på summen. Jeg priser ikke slik: prisen settes per kunde etter en prat
   og en demo. /kalkulator sender videre til /priser i vercel.json.
   Prisstigen står igjen som tekst i svaret om hva en nettside koster. */

/* ---------------------------------------------------------------
   SAMMENLIGN. Ærlige side-mot-side med de vanligste DIY-alternativene
   kunden uansett vurderer. Fortsatt ingen Shopify-side: nettbutikk er
   ikke et eget spor i prismodellen, så den sammenligningen ville vært
   mot noe med udefinert pris. Landingssiden /lage-nettbutikk finnes
   likevel, fordi søket eksisterer, men den oppgir bevisst ingen fastpris
   og henviser til en samtale i stedet. Endres dette, endre begge steder.
   --------------------------------------------------------------- */
export const sammenlignOversikt = [
  {
    slug: 'wix',
    navn: 'Wix',
    rute: '/sammenlign/wix',
    kort: 'Bygge selv med en drag-and-drop-bygger, eller få det gjort for deg? Pris over tid, eierskap og hastighet side om side.',
  },
  {
    slug: 'wordpress',
    navn: 'WordPress',
    rute: '/sammenlign/wordpress',
    kort: 'Fleksibelt, men noen må vedlikeholde det. Sikkerhet, plugin-oppdateringer og hva det koster over tid.',
  },
];

export const sammenlignWix = {
  navn: 'Wix',
  intro: 'Wix er et solid verktøy for å bygge en nettside selv. Det du betaler med, er timene du bruker på å bygge og vedlikeholde den selv.',
  rader: [
    ['Hvem bygger siden', 'Du, i byggeren deres', 'Jeg, fra første skisse til lansering'],
    /* Jeg selger selv leie til eie, så raden må si hva forskjellen
       faktisk er: deres løper så lenge siden skal stå, mitt slutter
       etter 12 måneder, og da er siden din. */
    ['Pris', 'Abonnement, hver måned, for alltid', 'Fastpris én gang, eller leie til eie som ender etter 12 måneder'],
    ['Eierskap', 'Låst til Wix sin plattform', 'Du eier siden og kan ta den med deg videre'],
    ['Hastighet og SEO', 'Tyngre byggerkode, varierende', 'Håndkodet og lettvekt fra dag én'],
    ['Din tid', 'Du bygger og vedlikeholder selv', 'Jeg bygger, du godkjenner et gratis utkast først'],
    ['Support', 'Generisk chat-support', 'Direkte med meg, på telefon og e-post'],
  ],
  konklusjon: 'Har du tid og lyst til å lære et byggeverktøy, og bedriften tåler at nettsiden ser sånn ut, er Wix et fint sted å starte. Vil du ha en side som gir henvendelser, uten at du selv må bli webdesigner, er det dette jeg gjør.',
};

export const sammenlignWordpress = {
  navn: 'WordPress',
  intro: 'WordPress er gratis å laste ned. Det som koster er alt rundt: hosting, plugins og noen som følger med når en oppdatering brekker noe.',
  rader: [
    ['Grunnkostnad', 'Gratis kjerne, betal for hosting og plugins løpende', 'Fastpris inkluderer alt fra start'],
    ['Vedlikehold', 'Du eller en utvikler må oppdatere jevnlig', 'Håndkodet, uten plugins å holde ved like'],
    ['Sikkerhet', 'Mest angrepne publiseringssystem i verden, må følges med på', 'Ingen WordPress eller plugins å bryte seg inn gjennom'],
    ['Ytelse', 'Kan bli tung med mange plugins', 'Laster på under ett sekund'],
    ['Eierskap', 'Du eier siden, men trenger teknisk kompetanse for å drifte den', 'Du eier siden, jeg drifter den om du vil slippe'],
    ['Fleksibilitet', 'Tusenvis av plugins for spesialbehov', 'Det du trenger, bygget rett inn i siden'],
  ],
  konklusjon: 'Trenger du mange plugins eller har en intern utvikler som følger med, kan WordPress være riktig. De fleste små bedrifter jeg møter vil heller ha en side som bare virker, uten en liste over oppdateringer som venter på dem hver måned.',
};

/* ---------------------------------------------------------------
   METODE. En ekte sekvens, så nummerering er fortjent her
   (og bare her, ikke som stillas over hver seksjon).

   To tekstlengder med vilje: `kort` er én til to setninger skrevet for
   kortet på forsiden, `desc` er den lange versjonen på /metode. Å kutte
   desc ned automatisk (første setning, tegngrense) ville gjort at copyen
   på forsiden endret seg i det stille hver gang noen redigerte desc.
   --------------------------------------------------------------- */
export const stegene = [
  {
    tittel: 'Jeg bygger utkastet ditt',
    tid: '48 timer',
    kort: 'Send meg navnet på bedriften, så finner jeg resten selv. Du får en ferdig side å klikke i.',
    desc: 'Du sender meg noen linjer om bedriften, eller bare navnet, så finner jeg resten selv. Så bygger jeg et ferdig utkast av den nye siden din, som du kan åpne på mobilen og klikke rundt i.',
    punkter: ['Koster ingenting, uansett hva du lander på', 'Du trenger ikke levere noe på forhånd', 'Utkastet ligger på en privat lenke bare du får'],
  },
  {
    tittel: 'Du sier hva du synes',
    tid: 'Ditt tempo',
    kort: 'Se på den i fred og ro. Liker du den ikke, sletter jeg den, og du skylder meg ingenting.',
    desc: 'Se på den i fred og ro, gjerne sammen med noen. Liker du den ikke, sier du fra. Jeg sletter den, og ingen skylder noen noe. Liker du retningen, justerer jeg farger, tekst og struktur til den sitter. Det er nå vi blir enige om prisen, og den er fast.',
    punkter: ['Ingen forpliktelse før du sier ja', 'Fast pris avtalt før jeg gjør ferdig', 'Du bestemmer hva som skal med'],
  },
  {
    tittel: 'Jeg lanserer',
    tid: '1–2 uker',
    kort: 'Domene, hosting og sikker forbindelse ordner jeg. Har du en gammel side, byttes den uten nedetid.',
    desc: 'Domene, hosting og sikker forbindelse, så nettleseren aldri varsler om usikker side. Har du en gammel side, flytter jeg deg over uten nedetid. Jeg kobler på Google, tester på ekte mobiler, og sier fra når alt er oppe.',
    punkter: ['Domene og sikker forbindelse ordner jeg', 'Søkemotor-oppsett fra dag én', 'Gammel side byttes uten nedetid'],
  },
  {
    tittel: 'Jeg passer på, hvis du vil',
    tid: 'Løpende',
    kort: 'Med driftsavtale følger jeg med videre. Trenger du en endring, sender du en e-post.',
    desc: 'Velger du driftsavtale, følger jeg med videre: hosting, backup, overvåking og support. Trenger du å bytte et bilde eller legge til en ansatt, sender du en e-post, og som regel er det gjort samme dag. Velger du engangspris, eier du siden og får hjelp til å komme i gang selv.',
    punkter: ['Rimelige endringer inkludert i driftsavtalen', 'Du eier innholdet uansett modell', 'Bytt modell senere om behovet endrer seg'],
  },
];

/* ---------------------------------------------------------------
   FAQ. Spørsmålene folk faktisk stiller før de sier ja.
   --------------------------------------------------------------- */
export const sporsmal = [
  {
    q: 'Hva koster en nettside for en liten bedrift?',
    a: 'Alle sidene du har i dag, i nytt design, koster 8 990 kr eks. mva. Med tekstene skrevet om for Google og AI-søk koster det 15 900 kr. Oppskaler, med priskalkulator eller booking og tre måneder SEO, starter på 24 900 kr. Uansett nivå eier du alt fra dag én, du endrer tekst og bilder selv i et redigeringspanel, og hosting er med i prisen. Vil du heller betale 0 kr i dag, kan du leie siden til eie, fra 990 kr i måneden uten binding, og siden er din når 12 måneder er betalt. Du får alltid en fast pris før jeg begynner, og et gratis utkast først, så du ser resultatet før du betaler noe.',
  },
  {
    q: 'Hva er et gratis utkast, og hva forplikter det meg til?',
    a: 'Ingenting. Jeg bygger et ferdig, klikkbart utkast av den nye nettsiden din, med ditt innhold. Liker du det ikke, sletter jeg det, og du har ikke betalt noe. Du betaler først når du har sagt ja.',
  },
  {
    q: 'Hvor lang tid tar det?',
    a: 'Utkastet er som regel klart på 48 timer. Fra du godkjenner det til siden er oppe på ditt eget domene, går det vanligvis en til to uker. Tempoet styres mest av hvor raskt du rekker å gi tilbakemelding. Jeg er sjelden flaskehalsen.',
  },
  {
    q: 'Eier jeg nettsiden selv?',
    a: 'Ja. Med engangspris eier du siden med en gang, og domenet står i ditt navn. Vil du flytte den, får du koden når du ber om det. Med leie til eie er tekstene, bildene og domenet dine hele veien, og siden blir din når 12 måneder er betalt. Du står aldri fast hos meg teknisk, og jeg låser ingenting inne.',
  },
  {
    q: 'Hva hvis det skjer noe med deg?',
    a: 'Siden går videre som før. Den ligger hos Vercel, en stor driftsleverandør, så oppetiden hviler ikke på meg alene. Domenet står i ditt navn, og ber du om koden, får du den, så en annen utvikler kan ta over der jeg slapp.',
  },
  {
    q: 'Hva om jeg ikke liker utkastet?',
    a: 'Da sier du fra, så justerer jeg det. Eller vi avslutter der, og du skylder ingenting.',
  },
  {
    q: 'Er siden optimalisert for Google og mobil?',
    a: 'Ja. Struktur, metadata og hastighet ligger i bunnen fra start, og siden ser like bra ut på mobilen i bilen som på skjermen på kontoret. Jeg setter også opp Analytics og Search Console, så du ser hvor mange som kommer inn og hva de søkte på.',
  },
  {
    q: 'Hvem er det egentlig jeg snakker med?',
    a: 'Meg, Aleksander. Jeg designer, koder, skriver og setter opp serveren selv, så det er ingen prosjektleder i mellom og ingen kø. Sender du en e-post, er det jeg som leser den.',
  },
  {
    q: 'Hva skjer etter at siden er lansert?',
    a: 'Det bestemmer du. Enten drifter du siden selv med full kontroll, eller så tar jeg hosting, backup, overvåking og rimelige innholdsendringer til en fast månedspris. Trenger du en endring, sender du en e-post, og som regel er det gjort samme dag.',
  },
];

/* Google leser dette og kan vise spørsmålene direkte i søkeresultatet.
   Utledes alltid fra den samme listen som vises på siden, så schema og
   synlig tekst ikke kan komme ut av synk. */
export const lagFaqSchema = (liste) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: liste.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

export const faqSchema = lagFaqSchema(sporsmal);

/* Nettstedets adresse ett sted, så schema-hjelperne under slipper å
   gjenta den i hver fil. */
export const NETTSTED = 'https://oppskalert.no';

/* Brødsmuler som strukturert data.
 *
 * Google bruker dem til å bytte ut den nakne URL-en i søkeresultatet med
 * en lesbar sti («oppskalert.no › Vanlige spørsmål › Hva koster …»), og
 * de forteller samtidig hvilken side som er forelder til hvilken. Uten
 * dem framstår hver underside som løsrevet, også når den ligger tre nivå
 * ned i menyen.
 *
 * Tar en liste av { navn, rute }. Forsiden legges på som første ledd her,
 * så ingen kaller kan glemme den. Siste ledd skal være siden man står
 * på, og den skal ha `rute` selv om den peker på seg selv: Google
 * forventer et item på hvert ledd.
 *
 *   lagBrodsmuleSchema([
 *     { navn: 'Vanlige spørsmål', rute: '/vanlige-sporsmal' },
 *     { navn: item.q, rute: `/vanlige-sporsmal/${item.slug}` },
 *   ])
 */
export const lagBrodsmuleSchema = (steg) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ navn: 'Forside', rute: '/' }, ...steg].map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: s.navn,
    item: `${NETTSTED}${s.rute === '/' ? '/' : s.rute}`,
  })),
});

/* ---------------------------------------------------------------
   FAQ per side.

   Hver rute som viser en FAQ skal ha sitt eget sett. Grunnen er ikke
   variasjon for variasjonens skyld: to ruter som viser den samme
   FAQPage-en er duplisert strukturert data på to URLer, og da velger
   Google én av dem og forkaster den andre. /priser og forsiden delte
   nøyaktig samme åtte spørsmål fram til 13. august 2026.

   Avgrensningen mellom sidene er den samme som for brødteksten, og den
   står i kommentaren øverst i hver sidefil: /priser eier pris,
   /webdesign-oslo eier det lokale, /nettside-design eier det visuelle.
   Derfor svarer landingssidene bevisst kort på pris og lenker videre,
   i stedet for å gjenta prislisten og konkurrere med /priser.
   --------------------------------------------------------------- */

/* /priser. Prisspesifikke spørsmål, ingen overlapp med listen over.
   Tallene skal alltid stemme med `pakker` og `prismodeller` lenger oppe
   i denne filen. Endrer du prisene der, endre dem her også. */
export const prisSporsmal = [
  {
    q: 'Hva koster en nettside i Norge i 2026?',
    a: 'Hos meg er det tre nivåer. Enkel, 8 990 kr eks. mva, er alle sidene du har i dag, i nytt design og satt opp så Google kan lese dem. Synlig, 15 900 kr, er det samme med tekstene skrevet om for Google og AI-søk. Oppskaler, fra 24 900 kr, har i tillegg interaktive moduler som priskalkulator eller booking, og tre måneder SEO med månedlig rapport. Redigeringspanelet, der du endrer tekst og bilder selv, og hosting er med i alle tre. Du får alltid en fast pris før jeg skriver en linje kode.',
  },
  {
    q: 'Hva er forskjellen på engangspris og driftsavtale?',
    a: 'Det er tre ting, ikke to. Engangspris: du betaler 8 990 kr (Enkel), 15 900 kr (Synlig) eller fra 24 900 kr (Oppskaler) én gang og eier siden med en gang. Leie til eie: jeg bygger siden, du betaler fra 990 kr i måneden uten binding, og siden er din når 12 måneder er betalt. Serviceavtale: siden står allerede der, og jeg gjør endringene og passer på den for 550 kr i måneden, uten binding. Hosting er med i prisen på siden uansett.',
  },
  {
    q: 'Kommer det noe på toppen av prisen?',
    a: 'Prisene er eks. mva, og domenet kommer i tillegg. Et .no-domene koster typisk 100 til 300 kr i året, og det står i ditt navn fra dag én. Ut over det er det ingen oppstartsavgift, ingen lisenser og ingen plugin-abonnementer, for siden er håndkodet og har ikke noe å abonnere på.',
  },
  {
    q: 'Hva koster det å endre noe etter at siden er lansert?',
    a: 'Har du driftsavtale, er rimelige endringer inkludert. Skal du bytte et bilde, rette en tekst eller legge til en ansatt, sender du en e-post, og som regel er det gjort samme dag. Har du engangspris, avtaler vi pris per jobb, eller du gjør det selv i redigeringspanelet.',
  },
  {
    q: 'Kan jeg bytte mellom modellene senere?',
    a: 'Ja. På ren drift er det ingen bindingstid, så du kan bytte nivå eller si opp når du vil. Leie til eie har heller ingen binding. Sier du opp før 12 måneder, gjør vi opp resten av byggesummen og siden blir din, eller siden tas ned når den betalte perioden er slutt. Tekstene, bildene og domenet er dine uansett.',
  },
  {
    q: 'Hvorfor fast pris og ikke timepris?',
    a: 'Fordi timepris flytter risikoen over på deg. Går jobben tregere enn ventet, er det du som betaler for det. Med fast pris avtalt før jeg begynner vet du nøyaktig hva sluttsummen blir, og det er min jobb å treffe estimatet. Vokser omfanget underveis, sier jeg fra og vi avtaler det nye tallet før jeg gjør noe.',
  },
];

// Oppslag på id, så svarene under kan lese prisene i stedet for å gjenta dem.
const pakke = (id) => prismodeller.find((p) => p.id === id);
const drift = (id) => driftNivaer.find((n) => n.id === id);

/* De fem søkeordsdrevne landingssidene. Fire til fem spørsmål hver, valgt
   ut fra hva folk faktisk spør om akkurat det temaet. */
export const landingsSporsmal = {
  seo: [
    {
      q: 'Hvor lang tid tar det før søkemotoroptimalisering gir resultater?',
      a: 'På et nytt domene ser du gjerne de første visningene i Search Console etter noen uker, og posisjonene setter seg over et par måneder. Har du et etablert domene og problemet er teknisk, går det fortere: retter vi en sitemap som svarer med feilmelding, kan sidene være indeksert i løpet av dager. Alle som lover deg resultater neste uke selger deg noe annet enn de sier.',
    },
    {
      q: 'Kan du garantere at jeg havner først i Google?',
      a: 'Nei, og ingen kan det. Google er ikke en knapp noen kan trykke på. Det jeg kan love er at du får se målingene selv. Search Console settes opp på ditt eget domene med tilgang til deg, så du ser hvilke søk du dukker opp på, hvor mange som klikker, og om kurven peker riktig vei.',
    },
    {
      q: 'Hva er forskjellen på å rangere i Google og å bli sitert av ChatGPT?',
      a: 'Google sender folk til siden din. En AI-assistent svarer i stedet for deg, og nevner deg bare hvis den har noe å nevne. Kravene overlapper mye, men de fleste AI-crawlere kjører ikke JavaScript i det hele tatt, så en side som Google så vidt klarer å tolke er helt tom for dem. Ferdig lest tekst, strukturerte data og en llms.txt er det som skiller.',
    },
    {
      q: 'Må jeg kjøpe en ny nettside for at du skal jobbe med søk?',
      a: 'Nei. Jeg begynner med å hente siden du har slik en robot gjør, og si hva jeg finner. Ofte ligger de største funnene i ting som kan rettes på siden som allerede står der. Er selve fundamentet problemet, sier jeg det rett ut, og så er det ditt valg hva du gjør med det.',
    },
    {
      q: 'Hva koster søkemotoroptimalisering hos deg?',
      a: 'SEO-abonnementet starter på 2 990 kroner i måneden, og omfanget avtaler vi etter hva du vil bli funnet på. Hver måned får du en rapport med vanlige ord, en AI-sjekk av om ChatGPT og de andre nevner deg, en ny side eller artikkel, og retting av det rapporten finner. Grunnarbeidet ligger dessuten inne i alle nye sider jeg bygger. Trenger du en engangsjobb på en side du allerede har, avtaler vi fast pris etter at jeg har sett hva som står i veien.',
    },
  ],

  oslo: [
    {
      q: 'Må jeg møte deg fysisk?',
      a: 'Nei, men du kan. Jeg holder til på Røa og tar gjerne en kaffe før vi begynner, hvis det gjør beslutningen lettere. Ellers går det meste på e-post og telefon. Uansett snakker du med meg hele veien.',
    },
    {
      q: 'Jobber du bare med bedrifter i Oslo?',
      a: 'Nei, jeg jobber over hele landet. Men søker noen etter webdesign i Oslo, leter de som regel etter noen de kan ringe og holde ansvarlig, og da hjelper det at jeg sitter her. For selve jobben betyr geografien lite.',
    },
    {
      q: 'Hvorfor spiller det inn for søk at bedriften ligger i Oslo?',
      a: 'Fordi lokale søk rangeres på andre signaler enn vanlige søk. Google Bedriftsprofil må være koblet riktig, adressen må stå likt på tvers av oppføringer, og siden må gjøre det tydelig for søkemotorene hvor du holder til. Det bygger jeg inn fra start.',
    },
    {
      q: 'Hvor lang tid tar det fra start til lansering?',
      a: 'Utkastet er som regel klart på 48 timer. Fra du godkjenner det til siden er oppe på ditt eget domene går det vanligvis en til to uker. Har du en gammel side, byttes den uten nedetid. Tempoet styres mest av hvor raskt du rekker å gi tilbakemelding.',
    },
  ],

  design: [
    {
      q: 'Bruker du maler?',
      a: 'Nei. Jeg tegner strukturen for din bedrift og koder den for hånd. Maler er raske fordi noen andre har tatt alle valgene, men de har tatt dem for en annen bedrift enn din. Du ender med seksjoner du ikke trenger, og mangler den ene som ville solgt.',
    },
    {
      q: 'Kan jeg bruke logoen og fargene vi har fra før?',
      a: 'Ja, og som regel bør du. Har du en visuell identitet som fungerer, bygger jeg videre på den. Har du bare en logo og ingen retning ellers, foreslår jeg typografi og farger som kler den, og du sier hva du synes før noe er låst.',
    },
    {
      q: 'Får jeg se designet før jeg betaler?',
      a: 'Ja, hele siden, bygget med ditt innhold. Du kan åpne den på mobilen og klikke rundt i den. Er retningen feil, sier du det, og det har ikke kostet deg noe.',
    },
    {
      q: 'Hva om jeg vil endre designet senere?',
      a: 'Det går fint. Siden er håndkodet uten maler og plugins under, så en endring ett sted knekker sjelden noe et annet sted. Har du driftsavtale, sender du en e-post. Har du engangspris, eier du siden og kan gjøre det selv i redigeringspanelet, eller sette det bort til hvem du vil.',
    },
  ],

  bedrift: [
    {
      q: 'Hva må en bedriftsnettside inneholde for å være lovlig?',
      a: 'To ting rammer også enkeltpersonforetak. Nettsteder rettet mot allmennheten skal følge WCAG 2.1 nivå AA, altså nok kontrast mellom tekst og bakgrunn, beskrivende alt-tekst på bilder, og at hele siden kan brukes med tastatur alene. Og har du et kontaktskjema eller et analyseverktøy, behandler du personopplysninger, så du trenger personvernerklæring og et samtykke der det er like enkelt å si nei som ja. Forhåndsavkryssede bokser er ikke lov.',
    },
    {
      q: 'Hva trenger jeg å ha klart før vi setter i gang?',
      a: 'Navnet på bedriften. Resten finner jeg selv, og jeg bygger utkastet før du har levert noe som helst. Har du bilder, tekster eller en logo du vil bruke, tar jeg gjerne imot det, men det er ikke noe du trenger å vente på før vi kommer i gang.',
    },
    {
      q: 'Kan du flytte nettsiden vi har i dag?',
      a: 'Ja. Har du en gammel side, flytter jeg deg over uten nedetid, og de gamle adressene sendes videre, så du ikke mister det du har bygget opp i Google. Står domenet i en tidligere leverandørs navn, hjelper jeg deg med å få det over i ditt eget.',
    },
    {
      q: 'Hvem eier nettsiden etterpå?',
      a: 'Du. Domenet står i ditt navn fra dag én, og du eier innholdet og designet uansett hvilken modell du velger. Velger du driftsavtale, er det fordi du vil slippe det tekniske, ikke fordi du er låst. Du kan når som helst ta med deg siden videre til noen andre.',
    },
  ],

  nyNettside: [
    {
      q: 'Mister jeg plasseringene i Google når jeg bytter nettside?',
      a: 'Ikke hvis flyttingen gjøres riktig. Hver adresse på den gamle siden kartlegges før noe annet skjer, og hver av dem får en permanent videresending til den nye adressen. Da følger verdien som er bygget opp i Google med over, og lenker fra andre nettsteder fortsetter å virke. Det er når den gamle adressen bare forsvinner at trafikken gjør det samme.',
    },
    {
      q: 'Blir siden borte mens den nye bygges?',
      a: 'Nei. Den gamle siden står live helt til du har sett den nye og sagt ja. Selve byttet tar minutter, og e-posten på domenet flyttes først, slik at den aldri er nede. Kundene dine merker ingenting annet enn at siden plutselig ser annerledes ut.',
    },
    {
      q: 'Hva om domenet står i den gamle leverandørens navn?',
      a: 'Det er vanligere enn folk tror, og det løses. Jeg hjelper deg med å få domenet overført til ditt eget navn, og fra da av står det der uansett hvem som drifter siden. Du skal eie adressen din selv, ellers er du låst til en leverandør du kanskje ikke vil ha.',
    },
    {
      q: 'Kan jeg beholde tekstene og bildene fra den gamle siden?',
      a: 'Ja, og det som allerede rangerer i Google blir med over uten å skrives om. Det er ingen grunn til å kaste innhold som virker. Det som pleier å endres er strukturen rundt det, altså hva som står øverst, hvor kontaktpunktet er, og hvor raskt siden laster.',
    },
    {
      q: 'Hvor lang tid tar en ny nettside?',
      a: 'Utkastet er som regel klart på 48 timer, og den ferdige siden på en til to uker. Du trenger bare å oppgi navnet på bedriften for at jeg skal komme i gang. Et byrå bruker gjerne seks til ti uker på det samme, mest på møter og godkjenningsrunder.',
    },
  ],

  nettbutikk: [
    {
      q: 'Hva koster det å lage en nettbutikk?',
      a: 'Nettbutikk er den ene leveransen jeg ikke oppgir fastpris på før vi har snakket sammen. Fem produkter uten varianter og ti tusen produkter med lager, størrelser og regnskapsintegrasjon er to helt forskjellige jobber. Du får likevel fast pris før jeg skriver en linje kode, som på alt annet.',
    },
    {
      q: 'Kan kundene betale med Vipps?',
      a: 'Ja. Norske kunder forventer Vipps. Vipps og kort settes opp og testes før butikken åpner, og Vipps står på første skjerm i kassen.',
    },
    {
      q: 'Hvordan fungerer frakt?',
      a: 'Frakt settes opp mot Bring eller Posten, med riktige priser i kassen. Det viktigste er at fraktprisen er synlig tidlig, og ikke dukker opp som en overraskelse i siste skjermbilde. Det er en av de vanligste grunnene til at folk forlater handlekurven.',
    },
    {
      q: 'Kan jeg legge inn og endre produkter selv?',
      a: 'Ja. Du får lagerstyring og ordreoversikt du klarer å bruke uten opplæring. Å legge til et produkt, justere en pris eller se hva som er solgt skal du kunne gjøre selv, uten å sende meg en e-post om det.',
    },
  ],
  /* /priser/hvilken-pakke (6.12.2026). Spørsmålene er de en ekte lead
     (samtaleterapeut) stilte før hun ville velge nivå, uten navn. Siden er
     mest en lenke i følgemailene, så den svarer fullt ut der /priser bare
     har kortene. Prisene leses fra prismodeller og driftNivaer over, og
     vilkårene står i tilbud/MAL.md. `lenke` vises under svaret av FAQ.jsx. */
  pakke: [
    {
      q: 'Hva inngår i søkeordsanalysen og SEO-arbeidet i Synlig?',
      a: 'Søkeordsjekken er det første jeg gjør. Jeg finner hva kundene dine skriver i Google når de leter etter det du tilbyr, med søkevolum for bransjen og stedet ditt, og ser hvilke sider som ligger øverst på de søkene i dag. Så skriver jeg tekstene på siden om etter det: hver side får ett søk den skal svare på, med egen tittel, beskrivelse og overskrifter, og svaret står først, slik Google og AI-søk henter det ut. Du leser og godkjenner tekstene før siden går ut. Søkeordsjekken og tekstene gjøres én gang, mens siden bygges.',
    },
    {
      /* Bekreftet av Aleksander 6.12.2026: krav på profilen og retting av
         adressen i alle nivåer, løpende arbeid med profilen i Oppskaler. */
      q: 'Er optimalisering av Google-bedriftsprofilen med?',
      a: 'Uansett nivå hjelper jeg deg å gjøre krav på profilen og rette adressen og opplysningene der. Løpende arbeid med profilen er med i Oppskaler. Google-omtalene dine legges inn på nettsiden i alle tre nivåene.',
      lenke: { tekst: 'Hva Google-bedriftsprofilen er, og hvordan den settes opp', rute: '/vanlige-sporsmal/google-bedriftsprofil' },
    },
    {
      q: 'Jobber du med teknisk tilrettelegging for søkemotorer og AI-tjenester?',
      a: 'Ja, i alle tre nivåene. Siden leveres som ferdig tekst, så Google og AI-tjenester som ChatGPT kan lese den uten å kjøre JavaScript. Den får sidekart, egen tittel og beskrivelse per side og strukturerte data om virksomheten, og gamle adresser sendes videre til de nye, så du beholder plassene du har i Google. Search Console og Analytics settes opp, så du ser tallene selv. Forskjellen mellom nivåene ligger i tekstene: i Enkel beholder du tekstene du har, i Synlig skriver jeg dem om etter det kundene dine søker på.',
    },
    {
      q: 'Kan jeg få en vurdering av hvordan jeg ligger an i Google før vi setter i gang?',
      a: 'Ja, gratis og uten forpliktelser. Den gratis nettsidesjekken henter forsiden din slik Google og ChatGPT gjør, og gir en karakter fra A til F på noen sekunder. Vil du vite hvor du dukker opp på søkene kundene dine bruker, sjekker jeg det for deg før du bestemmer deg.',
      lenke: { tekst: 'Gratis nettsidesjekk', rute: '/gratis-nettsidesjekk' },
    },
    {
      q: 'Får alle sidene jeg har i dag nye tekster i Synlig, eller bare noen?',
      a: 'Alle. I Synlig skriver jeg om tekstene på forsiden og på alle undersidene du har i dag. Antallet sider endrer ikke prisen. Nye sider som skal lages etter at siden er levert, avtaler vi pris på for seg.',
    },
    {
      q: 'Hva er forskjellen på SEO i Synlig og de tre månedene i Oppskaler?',
      a: `Synlig er arbeidet som gjøres én gang, mens siden bygges: søkeordsjekken og de nye tekstene. Oppskaler har det samme, og i tillegg tre måneder med SEO etter at siden er ute: en rapport hver måned med vanlige ord om hvem som fant deg og på hvilke søk, en sjekk av om ChatGPT og Google AI nevner deg, én ny side eller artikkel i måneden, og retting av det rapporten finner. Etter de tre månedene velger du selv: SEO-avtalen fra ${drift('seo').fra} kr i måneden, serviceavtalen til ${drift('service').fra} kr, eller ingen av dem.`,
    },
    {
      q: 'Er sikkerhetsoppdateringer, backup og vedlikehold med i hostingen?',
      a: `Hosting, sikker forbindelse (SSL) og retting av feil fra min side er med i prisen på alle nivåer. Siden er håndkodet uten WordPress, så det finnes ingen plugins som må holdes oppdatert. Sikkerhets- og programvareoppdateringer, backup og endringene du ber om ligger i serviceavtalen til ${drift('service').fra} kr i måneden, uten binding. Velger du leie til eie, er serviceavtalen med de første tolv månedene.`,
    },
    {
      q: 'Eier jeg siden, tekstene og innholdet når den er ferdig?',
      a: 'Ja. Med engangspris eier du siden med en gang, og domenet står i ditt navn. Med leie til eie er tekstene, bildene og domenet dine hele veien, og siden blir din når tolv måneder er betalt.',
      lenke: { tekst: 'Hva eierskap betyr i praksis', rute: '/vanlige-sporsmal/eier-jeg-nettsiden-selv' },
    },
    {
      q: 'Er leie til eie eks. mva., og hva skjer om jeg vil avslutte før tolv måneder?',
      a: `Ja, alle priser er eks. mva, også månedsprisene: ${pakke('enkel').mnd} kr for Enkel, ${pakke('medium').mnd} kr for Synlig og fra ${pakke('komplett').mnd} kr for Oppskaler, uten binding. Sier du opp før tolv måneder er betalt, gjør vi opp resten av byggesummen og siden blir din, eller siden tas ned når den betalte perioden er slutt. Tekstene, bildene og domenet er dine uansett.`,
    },
    {
      q: 'Hvilket nivå passer hvis investeringen skal stå i forhold til hvor mye jeg jobber?',
      a: `Det kommer an på hvor mange nye kunder du vil ha fra nettet. Har du nok å gjøre og vil ha en ryddig side folk finner fram på, holder Enkel til ${pakke('enkel').fra} kr. Vil du ha flere henvendelser fra folk som søker på det du gjør, er Synlig til ${pakke('medium').fra} kr riktig, fordi tekstene er det Google og AI-søk leser. Oppskaler passer når du har plass til flere kunder og vil se hver måned hva siden gir. Vil du spre kostnaden, kan alle nivåene leies til eie fra ${pakke('enkel').mnd} kr i måneden.`,
    },
  ],
};

/* ---------------------------------------------------------------
   PORTEFØLJE. Ekte sider i drift for ekte norske bedrifter.
   --------------------------------------------------------------- */
/* Porteføljen. Rekkefølgen er den fra studio-mal-demoen, se
   inspirasjon/demo-studio-mal.md.

   `full` er en fullsides-fangst på 640 x 2500 som ruller sakte inni en
   nettleserramme på kortet. `til` er hvor langt den rammen skal rulle, i
   prosent av bildehøyden, og er MÅLT per side, ikke satt likt for alle:
   fangsten er 2500 px høy uansett hvor lang siden faktisk er, så en kort
   side har blank plass nederst. Ruller den like langt som en lang side,
   står kortet tomt i halve runden. Målt 19. august 2026 med
   scratchpad-skriptet fangst.mjs, som skriver ut anbefalt verdi selv.

   Regnestykket: 2500 / 640 = 3,906. Vinduet står i 4:3 og viser
   0,75 / 3,906 = 19,2 % av bildet av gangen. Endres fangsthøyden eller
   vindusformatet, må `til` regnes om for alle.

   irmelindrake.no er ute av visningslisten. Det er en kollegas prosjekt
   uten vår tilgang, står i CLAUDE.md som utenfor rekkevidde. Den ligger
   igjen nederst uten `full`, så den fortsatt finnes for eventuelle
   lenker, men vises ikke i rammene på forsiden.

   alphanegotiations.com var ute av samme grunn (HTTP 500, footer som
   krediterte et annet byrå), men er tilbake fra 25. august 2026: begge
   feilene var rettet ved ny måling. Se kommentaren ved oppføringen. */
/* Porteføljebildene finnes i to oppløsninger. Filnavnet er 1x, det samme
   navnet med @2x er dobbelt så bredt. Skjermbildene ble tidligere servert
   i 640 px og vist på 646, altså halv oppløsning på enhver 2x-skjerm, og
   det er den eneste fotografien på siden. srcSet lar 1x-skjermer slippe å
   laste den tunge fila. Legger du inn et nytt prosjekt, skyt begge to. */
export const toganger = (src) => `${src} 1x, ${src.replace('.webp', '@2x.webp')} 2x`;

/* `farge` er kundens farge på toppstripen i nettleserrammene (se
   .ramme-topp.merket i index.css). Regnet ut 17. oktober 2026 fra
   skjermbildet i public/websider/full: snittet av den vanligste sterke
   fargetonen øverst på siden. Det gir en mørkere og roligere farge enn
   knappefargene på kundenes sider. Valgt av
   Aleksander fra en prøve med fire varianter. Nytt prosjekt: regn ut på
   samme måte, eller sett fargen for hånd. */
export const prosjekter = [
  /* Cécile Moroni. Lagt inn 1. desember 2026 etter ønske fra Aleksander,
     øverst på /arbeid og først i forsidegalleriet, lanseringsdagen.
     Domenet er ikke flyttet ennå: cecilemoroni.com viser fortsatt den gamle
     WordPress-siden, så kortet lenker til cecilemoronidemo.oppskalert.no,
     samme grep som GTI under. Bytt url og domene til cecilemoroni.com og
     skyt bildene på nytt når domenet peker hit. (cecilemoroni.netlify.app
     er det gamle utkastet fra mars, ikke bruk det.) Skjermbildene er tatt
     1.12 med oppsettet i scripts/skjermbilder.mjs, med heroens video
     frosset på første bilde. Fargen er kundens --c-aksent, satt for hånd.
     Siden er 7688 px høy, så fangsten er vanlig 5000 px og --til er -81%.
     Case-siden kom 1.12.2026 (/arbeid/cecile-moroni). Det gamle
     cecil-moroni.webp er ikke i bruk. */
  { img: '/websider/cecile-moroni.webp', slug: 'cecile-moroni', farge: '#2e2370', full: '/websider/full/cecile-moroni.webp', til: '-81%', navn: 'Cécile Moroni', bransje: 'Konferansier · stand-up', url: 'https://cecilemoronidemo.oppskalert.no/', domene: 'cecilemoronidemo.oppskalert.no' },
  /* Terapihjelp. Lagt inn 1. desember 2026 etter ønske fra Aleksander
     («gjerne langt oppe»), rett bak Cécile Moroni, så den er med blant de
     fire kortene på forsiden. Live på terapihjelp.no (Vercel) fra lanseringen,
     og Erik sa ja til at siden brukes som referanse i samtalen 23.11.
     Gestaltterapeuter faller inn under alternativloven, så case-teksten
     sier «tilbud», aldri «behandling». Skjermbildene er tatt fra
     terapihjelp.no 1.12 med oppsettet i scripts/skjermbilder.mjs. Fangsten
     er vanlig 5000 px, så --til er -81%. Fargen er tekstaksenten #2F6A73
     fra kundens egen design system-blokk. */
  { img: '/websider/terapihjelp.webp', slug: 'terapihjelp', farge: '#2f6a73', full: '/websider/full/terapihjelp.webp', til: '-81%', navn: 'Terapihjelp', bransje: 'Terapi · Tønsberg', url: 'https://www.terapihjelp.no/', domene: 'terapihjelp.no' },
  /* Appstart. Lagt inn 29. september 2026. Aleksanders eget selskap
     sammen med Magnus, ikke et kundeoppdrag. Case-siden kom samme dag,
     se caser i demo-innhold.js. Fangsten er vanlig 5000 px
     (forsiden er 6370 px høy), så --til er -81% som Woxen Hage. */
  { img: '/websider/appstart.webp', slug: 'appstart', farge: '#114b35', full: '/websider/full/appstart.webp', til: '-81%', navn: 'Appstart', bransje: 'Apputvikling', url: 'https://appstart.no/', domene: 'appstart.no' },
  /* GTI Karmøy AS. Lagt inn 24. november 2026 etter ønske fra Aleksander:
     40 av 53 som klikket på /arbeid fra purringen i november var
     håndverkere, og ingen av kortene var en håndverker. Kunden er solgt og
     har sagt ja til å bli vist, men siden er ikke lansert ennå, så kortet
     lenker til demoadressen. Bytt url og domene til gtikarmoy.no og skyt
     bildene på nytt når domenet er flyttet. Skjermbildene er tatt fra
     gti-demo.vercel.app med Design Lab-panelet (#lab) skjult. Fargen er
     kundens --c-aksent, satt for hånd. Sidehøyden er over 5000 px, så
     fangsten er vanlig 5000 px og --til er -81%. */
  { img: '/websider/gti.webp', slug: 'gti', farge: '#ff8200', full: '/websider/full/gti.webp', til: '-81%', navn: 'GTI Karmøy', bransje: 'Grunnarbeid · Karmøy', url: 'https://gti-demo.vercel.app/', domene: 'gti-demo.vercel.app' },
  /* Jakobsen Takst & Bygg. Lagt inn 9. oktober 2026. Skjermbildene er
     tatt på nytt 15. oktober 2026 fra jtob.no etter at siden gikk live,
     med heroen som viser Harstad sett fra Immelen. */
  { img: '/websider/jakobsen-takst.webp', slug: 'jakobsen-takst', farge: '#b71817', full: '/websider/full/jakobsen-takst.webp', til: '-81%', navn: 'Jakobsen Takst & Bygg', bransje: 'Takst · Harstad', url: 'https://jtob.no/', domene: 'jtob.no',
    /* Dronefilmen i toppen (23.11.2026). Skjermbildet i full/ er tatt på
       nytt samme dag, så filmen treffer den nåværende siden. */
    film: '/websider/film/jakobsen-takst-topp.mp4' },
  { img: '/websider/woxen-hage.webp', slug: 'woxen-hage', farge: '#5d7f35', full: '/websider/full/woxen-hage.webp', til: '-81%', navn: 'Woxen Hage', bransje: 'Hagestell · Oslo', url: 'https://www.woxenhage.no/', domene: 'woxenhage.no' },
  /* Prana Yoga Studio. Lagt inn 9. november 2026, live på
     pranayogakristiansand.no. Tar plassen Katrin Brubakk hadde som fjerde
     kort, og dermed plassen på /priser og /om (fire kort). Katrin er
     flyttet til etter Alpha Negotiations og Samtaleverkstedet til sist,
     begge etter ønske fra Aleksander. Fargen er skiferen fra logoen (#4C6971), målt da siden ble
     bygget, se research/KILDER.md i prana-yoga-studio. */
  { img: '/websider/prana-yoga.webp', slug: 'prana-yoga', farge: '#4c6971', full: '/websider/full/prana-yoga.webp', til: '-81%', navn: 'Prana Yoga Studio', bransje: 'Yoga · Kristiansand', url: 'https://www.pranayogakristiansand.no/', domene: 'pranayogakristiansand.no',
    /* Toppen av siden i bevegelse på case-siden (23.11.2026): opptak av
       heroen på 1280 x 1000, samme mål som skjermbildet i full/. */
    film: '/websider/film/prana-yoga-topp.mp4' },
  /* Terapihusene. Lagt inn 23. november 2026 etter ønske fra Aleksander,
     live på terapihusene.no fra 16. november. Ingen før-bilder på
     case-siden (Aleksander: «du trenger ikke ha førbilde»). Fangsten er
     vanlig 5000 px, så --til er -81%. Fargen er --c-accent fra kundens
     egen styles.css, satt for hånd. Står rett bak Prana etter ønske fra Aleksander
     (23.11.2026), så den er femte kort og ikke med på /priser og /om. */
  { img: '/websider/terapihusene.webp', slug: 'terapihusene', farge: '#8e5e52', full: '/websider/full/terapihusene.webp', til: '-81%', navn: 'Terapihusene', bransje: 'Terapi · tre byer', url: 'https://terapihusene.no/', domene: 'terapihusene.no' },
  /* Lillebekk Osteopati. Lagt inn 27. november 2026 etter ønske fra
     Aleksander, live på lillebekkosteopati.no fra 24. november. Står rett
     bak Terapihusene, sammen med de andre helsesidene. Skjermbildene er
     tatt 27.11 med samme oppsett som scripts/skjermbilder.mjs, før-bildet
     er fra frysingen 20.11 (~/.claude/assets/for-etter/lillebekkosteopati.no).
     Fargen er kundens --c-dyp (marine), satt for hånd. Siden er 7075 px
     høy, så fangsten er vanlig 5000 px og --til er -81%. */
  { img: '/websider/lillebekk.webp', slug: 'lillebekk', farge: '#1b2738', full: '/websider/full/lillebekk.webp', til: '-81%', navn: 'Lillebekk Osteopati', bransje: 'Osteopat · Lysaker', url: 'https://lillebekkosteopati.no/', domene: 'lillebekkosteopati.no' },
  /* Homeopati for deg (Kate Iren Feby) og Gunn K. Finnby. Lagt inn
     27. november 2026 etter ønske fra Aleksander, begge levert og live.
     Står bak Lillebekk, sammen med de andre helsesidene. Skjermbildene er
     tatt 27.11 med oppsettet i scripts/skjermbilder.mjs. Fargene er
     kundenes egne (--c-hav og --c-oliven), satt for hånd. hfordeg.no er
     4781 px høy, så --til er -80%; gunnfinnby.com fyller 5000 px, -81%. */
  { img: '/websider/hfordeg.webp', slug: 'hfordeg', farge: '#0d3540', full: '/websider/full/hfordeg.webp', til: '-80%', navn: 'Homeopati for deg', bransje: 'Homeopat · Lillestrøm', url: 'https://hfordeg.no/', domene: 'hfordeg.no' },
  { img: '/websider/gunn-finnby.webp', slug: 'gunn-finnby', farge: '#6a6756', full: '/websider/full/gunn-finnby.webp', til: '-81%', navn: 'Gunn K. Finnby', bransje: 'Familieterapi og homeopati · Lier', url: 'https://www.gunnfinnby.com/', domene: 'gunnfinnby.com' },
  /* Melanie Dahl. Lagt inn 21. august 2026, hentet fra arbeid en annen
     sesjon hadde liggende ukommittert i hovedtreet.

     Merk --til: -33% og ikke -79% som de andre. Fangsten hennes er
     640 x 715, ikke 640 x 2500, fordi melaniedahl.com sin forside faktisk
     bare er 1358 px høy. Det er en todelt inngangsside, Coaching og
     Scenekunst, ikke en lang side. Vinduet viser derfor 67 % av bildet av
     gangen i stedet for 19 %, og rullelengden må regnes ut fra det.
     Kopierer man -79% hit, ruller kortet langt forbi bunnen av bildet. */
  { img: '/websider/melanie-dahl.webp', slug: 'melanie-dahl', farge: '#3d6516', full: '/websider/full/melanie-dahl.webp', til: '-34%', navn: 'Melanie Dahl', bransje: 'Skuespill · mental trening', url: 'https://www.melaniedahl.com/', domene: 'melaniedahl.com' },
  /* Alpha Negotiations. Satt tilbake 25. august 2026. Sto ute av arrayen
     siden 21. august fordi siden svarte HTTP 500 og footeren krediterte
     et annet byrå, se CLAUDE.md. Begge var feil ved ny måling: siden
     svarer 200, og footeren peker nå til oppskalert.no. Både --til og
     bildene er tatt på nytt, det gamle skjermbildet hadde en Design
     Lab-knapp brent inn nede til venstre fra en tidligere demo-versjon.
     @2x skutt samtidig med samme rådata, se toganger() over.

     Til er -71%, ikke -79% som de fleste andre: forsiden er 3319 px høy,
     ikke lang nok til å fylle den vanlige 5000 px-fangsten, så bildet er
     640 x 1660, samme prinsipp som Melanie Dahl over. */
  { img: '/websider/alpha-negotiations.webp', slug: 'alpha-negotiations', farge: '#0d1d55', full: '/websider/full/alpha-negotiations.webp', til: '-71%', navn: 'Alpha Negotiations', bransje: 'Forhandling', url: 'https://alphanegotiations.com', domene: 'alphanegotiations.com' },
  { img: '/websider/katrin-brubakk.webp', slug: 'katrin-brubakk', farge: '#461823', full: '/websider/full/katrin-brubakk.webp', til: '-81%', navn: 'Katrin Brubakk', bransje: 'Psykolog · foredrag', url: 'https://katrinbrubakk.no', domene: 'katrinbrubakk.no' },
  { img: '/websider/steinar-husby.webp', slug: 'steinar-husby', farge: '#1c304d', full: '/websider/full/steinar-husby.webp', til: '-81%', navn: 'Steinar Husby', bransje: 'Foredrag', url: 'https://steinarhusby.no', domene: 'steinarhusby.no' },
  { img: '/websider/progressive-diplomacy.webp', slug: 'progressive-diplomacy', farge: '#418bbf', full: '/websider/full/progressive-diplomacy.webp', til: '-79%', navn: 'Progressive Diplomacy', bransje: 'Rådgivning', url: 'https://progressivediplomacy.com', domene: 'progressivediplomacy.com' },
  { img: '/websider/tore-sunde-rasmussen.webp', slug: 'tore-sunde-rasmussen', farge: '#2a3a60', full: '/websider/full/tore-sunde-rasmussen.webp', til: '-74%', navn: 'Tore Sunde-Rasmussen', bransje: 'Rådgivning', url: 'https://toresunderasmussen.no', domene: 'toresunderasmussen.no' },
  /* Tor Magnus Kolflaath. Lagt inn 30. september 2026. Levert og satt
     live 10. august, men aldri ført opp her. Ingen case-side, så kortet
     lenker rett ut til kolflaath.com. Samtaleverkstedet står etter, sist
     av dem med fangst, fordi Aleksander vil nedprioritere den (9.11.2026).

     Til er -67%: forsiden er 2912 px høy, så bildet er 640 x 1456 og
     vinduet viser 480 / 1456 = 33 % av det av gangen. Samme prinsipp som
     Melanie Dahl og Alpha Negotiations over. */
  { img: '/websider/kolflaath.webp', slug: 'kolflaath', farge: '#2a6372', full: '/websider/full/kolflaath.webp', til: '-67%', navn: 'Tor Magnus Kolflaath', bransje: 'Investor', url: 'https://kolflaath.com', domene: 'kolflaath.com' },
  { img: '/websider/samtaleverkstedet.webp', slug: 'samtaleverkstedet', farge: '#815c39', full: '/websider/full/samtaleverkstedet.webp', til: '-79%', navn: 'Samtaleverkstedet', bransje: 'Terapi', url: 'https://samtaleverkstedet.no', domene: 'samtaleverkstedet.no' },
  { img: '/websider/oppskalert.webp', navn: 'Oppskalert', bransje: 'Denne siden', url: 'https://oppskalert.no', domene: 'oppskalert.no' },
  { img: '/websider/irmelin-drake-ny.webp', navn: 'Irmelin Drake', bransje: 'Ledelse', url: 'https://irmelindrake.no', domene: 'irmelindrake.no' },
];

/* Kundeomtaler gjengis ordrett slik de ble skrevet. De er ikke
   skrevet om til "jeg"-tonen, for de er ikke mine ord. */
export const omtaler = [
  { sitat: 'Jeg fikk en vennlig henvendelse fra Aleksander i Oppskalert, og ble raskt imponert over kunnskapen og kompetansen deres. Det var lett å si ja til at de skulle oppgradere hjemmesiden min, og jeg er absolutt fornøyd med både samarbeidet og resultatet!', navn: 'Guro Brakestad', firma: 'Familieterapeut og foredragsholder' },
  { sitat: 'Jeg ble veldig fornøyd med resultatet og de leverte raskt!', navn: 'Katrin Brubakk', firma: 'katrinbrubakk.no' },
  { sitat: 'Oppskalert forsto raskt hva vi trengte og leverte en nettside som virkelig representerer oss. Profesjonelt, effektivt og en glede å samarbeide med.', navn: 'Thoralf Stenvold', firma: 'Progressive Diplomacy' },
  { sitat: 'Kjempefornøyd :)', navn: 'Irmelin Drake', firma: 'irmelindrake.no' },
];

/* ---------------------------------------------------------------
   KUNDEVURDERING. Stjernescoren som vises i heroen.

   Står som null med vilje. Så lenge den er null, rendres ingenting,
   verken stjerner eller tekst. Det er det trygge utgangspunktet.

   Grunnen til at den ikke bare er hardkodet til fem stjerner:
   markedsføringsloven krever siden 2022 at en næringsdrivende som
   viser fram kundevurderinger skal kunne dokumentere at de er ekte og
   opplyse hvordan de er samlet inn. En stjernescore ingen kunde har
   gitt er en oppdiktet måling, ikke en avrunding. Det står også som
   anti-referanse i PRODUCT.md under «Unmeasured numbers».

   Skal den fylles ut, må alle fire feltene være ekte og etterprøvbare:

     export const vurdering = {
       score: 5,          // faktisk snitt, ikke avrundet oppover
       antall: 7,          // antall vurderinger snittet bygger på
       kilde: 'Google',    // hvor de ligger, med navn kunden kjenner igjen
       url: 'https://...', // direktelenke dit, så påstanden kan sjekkes
     };

   Lenken er ikke pynt. Den er dokumentasjonen.

   Merk om SEO: ikke legg dette inn som aggregateRating i JSON-LD.
   Google regner vurderinger en virksomhet publiserer om seg selv som
   «self-serving», og de er ikke kvalifisert for stjerner i søkeresultatet.
   Ligger vurderingene på Google Bedriftsprofil, viser Google dem uansett
   selv i kartoppføringen, uten at vi trenger å merke dem opp her. */
/* Fylt ut 4. november 2026: 4,9 er tallet Google selv viser på
   profilen (snittet er 4,875 av åtte, Google runder til én desimal).
   Antallet vises ikke på siden (Aleksander 4.11.2026: åtte er for få til
   å skilte med). Lenken til profilen står alltid ved siden av snittet,
   så antallet kan etterprøves der. Fjern aldri lenken uten å ta antallet
   tilbake. Oppdater begge feltene når det kommer nye vurderinger. */
export const vurdering = {
  score: 4.9,
  antall: 8,
  kilde: 'Google',
  url: 'https://www.google.com/search?kgmid=/g/11z60rck3w',
};

/* ---------------------------------------------------------------
   HERO-BEVIS. Én navngitt kundeuttalelse rett under knappen.

   Dette står her i stedet for en stjernescore, og det er et bevisst
   valg, ikke en midlertidig løsning. Google Bedriftsprofilen har per
   19. august 2026 én anmeldelse. En femmer bygget på én anmeldelse er
   ikke ulovlig i seg selv, men å vise snittet uten å oppgi antallet er
   en villedende utelatelse etter markedsføringsloven § 7: 5 av 5 fra én
   og 5 av 5 fra femti er to helt ulike opplysninger, og leseren kan
   ikke skille dem uten tallet.

   Et navngitt sitat har ikke det problemet. Det er etterprøvbart i seg
   selv, det er konkret, og det sier noe en score ikke sier.

   `indeks` peker inn i omtaler i demo-innhold.js, så teksten aldri
   kommer ut av synk med omtaleseksjonen lenger nede på siden.
   Kortest mulige sitat vinner her: heroen tåler én linje, ikke fire.

   Bytt til `vurdering`-visningen når profilen har nok anmeldelser til
   at snittet betyr noe. Rundt ti er der tallet begynner å bære. */
export const heroBevis = {
  /* Katrin. Mélanie Dahl ble lagt først i omtaler 17. oktober 2026, så
     indeksen flyttet seg fra 1 til 2. */
  indeks: 2,
  /* Google Bedriftsprofilen. kgmid-formen er kanonisk og knyttet til
     oppføringen selv, i motsetning til en share.google-lenke, som er en
     delingslenke og kan slutte å virke.

     Merk hvordan denne brukes i App.jsx: den gjør IKKE navnet under
     sitatet klikkbart. Sitatet er hentet direkte fra kunden, ikke fra
     Google, og en lenke på navnet ville antydet at akkurat den
     uttalelsen ligger på profilen. Den står som en egen, merket lenke
     ved siden av i stedet. */
  url: 'https://www.google.com/search?kgmid=/g/11z60rck3w',
};
