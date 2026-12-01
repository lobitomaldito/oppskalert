---
name: Oppskalert
description: A colorless shell for a founder-led Norwegian web agency; every color on the page comes from the client work on display, except one deliberate signature dot.
colors:
  felt: "#e6e5f6"
  felt-dyp: "#dcdaf1"
  felt-kant: "#cbc9e4"
  hvit: "#ffffff"
  blekk: "#12111d"
  blekk-flate: "#1c1a2b"
  blekk-kant: "#2e2b42"
  blekk-mykt: "#5c5a70"
  kritt: "#f3f2fb"
  kritt-mykt: "#a09eb8"
  prikk: "#b8551a"
  prikk-lys: "#ffb17a"
typography:
  wordmark:
    fontFamily: "'Merke', system-ui, sans-serif"
    fontWeight: 800
    letterSpacing: "-0.035em"
    textTransform: lowercase
    lineHeight: 1
  hero:
    fontFamily: "'Suisse', system-ui, sans-serif"
    fontWeight: 300
    fontSize: "clamp(2.0625rem, 8.4vw, 5.25rem)"
    lineHeight: 1
    letterSpacing: "-0.028em"
  page-heading:
    fontFamily: "'Suisse', system-ui, sans-serif"
    fontWeight: 300
    fontSize: "clamp(2rem, 5.2vw, 3.75rem)"
    lineHeight: 1.02
    letterSpacing: "-0.028em"
  section-heading:
    fontFamily: "'Suisse', system-ui, sans-serif"
    fontWeight: 300
    fontSize: "clamp(1.5rem, 3.2vw, 2.375rem)"
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  title:
    fontFamily: "'Suisse', system-ui, sans-serif"
    fontWeight: 600
    fontSize: "1.0625rem"
    letterSpacing: "-0.012em"
  body:
    fontFamily: "'Suisse', system-ui, sans-serif"
    fontWeight: 400
    fontSize: "clamp(0.9375rem, 0.3vw + 0.875rem, 1rem)"
    lineHeight: 1.6
  label:
    fontFamily: "'Suisse', system-ui, sans-serif"
    fontWeight: 400
    fontSize: "0.8125rem"
    letterSpacing: normal
    textTransform: none
  quote:
    fontFamily: "'SectraFine', Georgia, serif"
    fontWeight: 400
    fontSize: "clamp(1.25rem, 2.9vw, 2rem)"
    lineHeight: 1.34
    letterSpacing: "-0.018em"
  price:
    fontFamily: "'SectraFine', Georgia, serif"
    fontWeight: 400
    fontSize: "clamp(2.25rem, 4.5vw, 3rem)"
    lineHeight: 1
    letterSpacing: "-0.025em"
rounded:
  liten: "8px"
  base: "14px"
  lg: "22px"
  full: "999px"
spacing:
  maks: "78rem"
  kant: "clamp(1.25rem, 5vw, 3.5rem)"
  luft: "clamp(3.5rem, 6vw, 5.5rem)"
components:
  button:
    backgroundColor: "{colors.blekk}"
    textColor: "{colors.kritt}"
    rounded: "{rounded.full}"
    padding: "0.75rem 1.25rem"
  button-hover:
    backgroundColor: "{colors.hvit}"
    textColor: "{colors.blekk}"
  button-on-dark:
    backgroundColor: "{colors.kritt}"
    textColor: "{colors.blekk}"
    hoverBackgroundColor: "{colors.prikk-lys}"
  pill:
    backgroundColor: transparent
    textColor: "{colors.blekk-mykt}"
    border: "1px solid {colors.felt-kant}"
    rounded: "{rounded.full}"
    padding: "0.5rem 0.95rem"
  card-service:
    backgroundColor: "{colors.hvit}"
    rounded: "{rounded.base}"
    padding: "clamp(1.5rem, 2.5vw, 2rem)"
  card-price:
    backgroundColor: "{colors.hvit}"
    rounded: "{rounded.base}"
    border: "1px solid transparent, {colors.blekk} when featured"
  card-testimonial:
    backgroundColor: "{colors.hvit}"
    textColor: "{colors.blekk}"
    border: "1px solid {colors.felt-kant}"
    rounded: "{rounded.lg}"
  panel-fact:
    backgroundColor: "{colors.felt}"
    rounded: "{rounded.lg}"
  browser-frame:
    backgroundColor: "{colors.hvit}"
    rounded: "{rounded.base}"
    shadow: "0 0 0 1px rgba(18,17,29,.09), 0 1.25rem 2.5rem -1.5rem rgba(18,17,29,.28)"
  footer:
    backgroundColor: "{colors.blekk}"
    textColor: "{colors.kritt}"
---

# Design System: Oppskalert

## 0. Ny forside (live 1. desember 2026)

Den nye forsiden (grenen `claude/jolly-meitner-p5nyca`, merget 1. desember)
snur rasjonert-aksent-regelen i seksjon 2 med vilje. Aleksander vil ha hvitt,
flere farger og et snillere, mer levende uttrykk, lånt fra de store
teknologiselskapenes reklame, og alt på forsiden skal være nytt. Der denne
seksjonen og resten av fila er uenige, gjelder denne seksjonen. Resten er
ikke skrevet om ennå.

- **Seks farger i tre styrker**, alle i `:root` i `src/index.css`: gul, blå,
  oransje, lilla, rosa og grønn. Flaten (`--bla`) er til prikker, ikoner og
  tekst på mørk bunn. `-ord` (`--bla-ord`) er til store ord på hvitt, over
  3:1 og aldri til liten tekst. `-dis` (`--bla-dis`) er panelfargen.
- **Gul og rosa har ingen `-ord`.** Mørk nok gul blir sennepsbrun, mørk nok
  rosa blir rød.
- **Én farge per seksjon, ett farget ord per overskrift.** Seksjonen velger
  farge med `.farge-<navn>`, ordet med `.ord-farge`.
- **Paneler, ikke bånd.** `.band` er en avrundet farget flate inni
  kolonnen, på hvit side.
- **Oransjen skal ikke dominere.** Den er igjen i punktumet i ordmerket,
  «Anbefalt»-merket og som én av fargene punktumet i heroen går gjennom.
  Etiketter uten seksjonsfarge har grå prikk, stjernene er gull.
- **Overskriftene står i Plus Jakarta Sans 700**, samme font som ordmerket.
  Det snur regelen «Display står i 300, aldri i 700» i seksjon 3.
- **Heroen er merkenavnet brukt som ord:** «Få bedriften oppskalert.»
  Første linje er liten og byttes én runde ved lasting (bedriften,
  nettsiden, synligheten). «oppskalert.» er gigantisk, skaleres opp ved
  lasting og skifter sakte farge mellom blå, lilla og grønn.
- **Én bevegelse går igjen: noe lite som blir stort.** Svermen i heroen
  (`Sverm.jsx`) skyter ut fra midten som fargede prikker. Eksemplene
  (`Eksempler.jsx`) deles ut fra en bunke. Omtalene (`OmtaleVegg.jsx`)
  spretter inn som bobler. Ingenting ruller av seg selv, så ingen
  pauseknapp trengs. Det som står på kortene skal være sant og kunne vises
  til.
- **Tre ting i heroen kan tas på, og alle tre er navnet.** Bokstavene i
  «oppskalert.» vokser der musepekeren er (`Merkeord.jsx`), naboene
  flytter seg så ingen overlapper. Tingene i svermen kan dras og spretter
  tilbake når de slippes. Punktumet er en gul firkant som vokser til den
  fyller heroen når siden rulles (`Flom.jsx`), og ender i fargen til
  seksjonen under, som derfor står på `--gul-dis`. Alt er styrt av
  brukeren, ingenting går i løkke. Uten mus går det én bølge gjennom ordet
  ved lasting. Med redusert bevegelse står heroen stille og hvit.
- **Merkeordet står én gang i DOM-en.** Bokstavene som vises tegnes med
  `attr()` og er skjult for skjermlesere, så H1 leses som «Få bedriften,
  nettsiden og synligheten oppskalert.»
- **Forsiden skal vise et etablert firma.** Den gir nesten ingen
  henvendelser, jobben dens er førsteinntrykket. Derfor står bevis først
  (21 bedrifter, 4,9 på Google), og gratis utkast, 48 timer og pris er
  tatt ut av heroen. Aleksander står som ansvarlig, ikke som den som tar
  telefonen.
- **Handlingen heter «Ta kontakt».** I menyen, på priskortene og i
  avslutningen. De dyre norske byråene gir bort en samtale, aldri selve
  produktet, så «Gratis utkast» står ikke på noen knapp. Utkastet før
  betaling er fortsatt sant og står som siste punkt på Enkel og i
  kvitteringen fra pakkevelgeren.
- **Knappen har en prikk som skaleres opp.** Har knappen en pil, står pila
  i en prikk til høyre. Under musepekeren vokser prikken til den fyller
  knappen i seksjonens farge, og pila går ut og kommer inn igjen. Knapper
  uten pil har flaten som glir opp. Priskortene bruker samme `.knapp`.
- **Detaljene som løfter:** skygge i tre lag (`--skygge-kort`), toppmeny
  med uskarphet bak og hårstrek når siden er rullet, glans over
  kundekortene (GlareHover fra React Bits) og merket «Se casen».
- **Den løpende avtalen har eget panel** under priskortene (`.vekstpanel`),
  lest fra `driftNivaer`. Det er den Aleksander vil selge mer av.
- **Bestilling** (`Bestilling.jsx`) viser veien fra første melding til
  lansert side som en scene: en melding skrives, en prikk jobber, en side
  bygges. Meldingen er et eksempel og siden en skisse av fargede blokker,
  aldri en ekte kundeside under en oppdiktet melding.
- **Spørsmålsboksen** (`Chat.jsx`) nede til høyre har ikke noe API. Svarene
  er `sporsmal` fra FAQ-en, og finnes det ikke svar, sier den det og viser
  telefonnummeret. Den later aldri som om en robot har tenkt.
- **Hentet utenfra:** `src/components/reactbits/` har fire komponenter fra
  React Bits (shadcn-registeret): TextType, SpotlightCard, ClickSpark og
  Magnet. Ingen av dem trenger nye pakker. Komponenter som krever `motion`
  er valgt bort, fordi siden selger fart.
- **Ordbytte med farge** er `ByttOrd.jsx` og `useOrdbytte`: én runde, under
  fem sekunder, står stille ved redusert bevegelse.
- **Rekkefølgen følger det en kald-mail-mottaker lurer på:** hero,
  eksempler, fakta, tjenester, priser, omtaler, om meg, prosess,
  redigering, spørsmål, pakkevelger. Ni av ti besøkende kommer fra en mail
  og vil se arbeid, tilbud, pris og hvem som står bak. Knappene i heroen
  går til priser og arbeid. Trygghetsbåndet, laptopen med Prana-siden og
  det store sitatet er tatt ut av forsiden.
- Bare forsiden er bygget om. Undersidene har fortsatt sand og fersken.

## 1. Overview

**Dette dokumentet beskriver systemet som gjelder fra 19. august 2026.**
Det forrige systemet, «Midnattsverkstedet» (mørk aubergine `#201335`, elfenben,
fersken), er lagt ned. Finner du referanser til midnattsverksted, dusty grape
eller banana cream andre steder i kodebasen eller i eldre notater, er de
utdatert. Denne fila beskriver kun det som faktisk står i `src/index.css`.

**Creative North Star: Det fargeløse skallet.** Malen er hentet fra det
nederlandske designstudioet mammutstudios.com (se
`inspirasjon/demo-studio-mal.md`). Hele siden veksler mellom ett blekt
periwinkle-felt (`#e6e5f6`) og rent hvitt. Ingen aksentflater, ingen
gradienter, ingen fargede kort. Skallet er bevisst dempet ned til to
nøytraler og ett blekk, fordi jobben til Oppskalert er å bygge sider for
andre, og de sidene skal være det eneste med farge på skjermen.

Sitat fra designnotatet, som er selve grunnlaget for alt i denne fila:

> Ingen aksentfarge. All farge på siden kommer fra kundearbeidet, som er den
> eneste fargen som beviser noe.

Mørkt forekommer nøyaktig to steder på hele siden: bunnteksten (`.bunn`) og
fylte knapper (`.knapp`, som som standard har mørk bakgrunn uansett hvilken
seksjon de står i). Utenfor de to stedene er `--blekk` alltid tekst, aldri
bakgrunn.

Sitatkortet var det tredje til 24. august 2026. Det er lysnet til et hvitt
kort med hårstrek, fordi det er sidens største flate etter bunnteksten: som
eneste mørke blokk midt i en lys side dro den blikket hardere til seg enn
innholdet fortjener. Antikvaen i sitatet gjør fortsatt jobben med å skille
kortet fra resten.

**Nøkkelegenskaper:**
- Ett blekt nøytralt felt og ett hvitt, ingen tredje flate
- Ingen aksentfarge i skallet, kundeskjermbildene bærer all fargen
- Ett signaturgrep: punktumet i ordmerket, i to verdier fordi det ene faller
  under lesbar kontrast på det andre feltet
- Flatt som standard: dybde kommer av tone og kant, skygge er reservert to
  steder
- Suisse Int'l bærer nesten all tekst, GT Sectra Fine rasjonert til to steder

## 2. Colors

> **Tokens.** Paletten finnes i to former med vilje. Hex-navnene (`--felt`,
> `--blekk`) er demoens egne og brukes av komponentklassene i
> `@layer components`. RGB-triplene (`--bg`, `--ink`, `--room`, `--room-ink`,
> `--surface`) er de Tailwind leser gjennom `tailwind.config.js`, slik at
> utility-klassene på de andre rutene treffer samme palett. Endres en farge,
> må begge former endres, de er ikke koblet automatisk. Se seksjon 6 for hele
> Tailwind-koblingen.

### Feltet
- **Felt** (`#e6e5f6`): standard sidebakgrunn. **15,0:1** kontrast mot blekk tekst.
- **Felt-dyp** (`#dcdaf1`): vannmerketonen bak hero-overskriften, og den dype
  varianten av feltet i priskalkulator og lignende.
- **Felt-kant** (`#cbc9e4`): hårfine kanter på piller, kort og lister på det
  lyse feltet.
- **Hvit** (`#ffffff`): løftede flater. Tjenestekort, priskort, dropdown-menyen
  og nettleserrammene rundt kundeskjermbildene.

### Blekket
- **Blekk** (`#12111d`): standard tekstfarge på feltet og på hvitt, **15,0:1**
  på felt. Samme verdi er også den ENESTE bakgrunnsfargen i de to mørke
  sonene (bunntekst og fylte knapper). Blekk bytter altså jobb alt ettersom
  hvor den står, aldri begge samtidig i samme setning.
- **Blekk-flate** (`#1c1a2b`): en anelse lysere enn blekk, brukt inni de mørke
  sonene selv, for å gi dem egen dybde uten å forlate mørket. Etter at
  sitatkortet ble lyst har den bare bunnteksten igjen.
- **Blekk-kant** (`#2e2b42`): hårfine kanter inni de mørke sonene.
- **Blekk-mykt** (`#5c5a70`): dempet tekst på feltet og på hvitt. **5,4:1** på
  felt, godkjent for løpende tekst.

### Kritt
- **Kritt** (`#f3f2fb`): lys tekst, kun på mørk bakgrunn. **16,8:1** på blekk.
- **Kritt-mykt** (`#a09eb8`): dempet lys tekst, kun på mørk bakgrunn. **7,2:1**
  på blekk.

### Punktumet, den ene aksenten
- **Prikk** (`#b8551a`, clay): punktumet i ordmerket når det står på det lyse
  feltet.
- **Prikk-lys** (`#ffb17a`, peach): punktumet når ordmerket står på mørk
  bakgrunn, altså i bunnteksten. To verdier av samme grunn: fersken faller
  til **1,4:1** på det blekke feltet og blir praktisk talt usynlig der, clay
  gjør ikke det.

### Navngitte regler

**Rasjonert-aksent-regelen.** Skallet har én farge, `--prikk`, og den er
rasjonert. All annen farge på siden kommer fra kundearbeidet som vises fram, i
nettleserrammene på arbeidssiden og forsiden. Legg aldri til en gradient, en
farget kant eller en andre merkefarge.

Regelen het tidligere «ingen aksent», og punktumet i ordmerket var eneste
unntak. Målt mot både referansebiblioteket og konkurrentene var det ett steg
for langt: en farge som aldri dekker en flate leses ikke som en farge siden
har, den leses som at siden ikke har noen. Fra 24. august 2026 har clay derfor
tre jobber, og bare tre:

1. Punktumet i ordmerket (`--prikk` på lyst felt, `--prikk-lys` på mørkt).
2. Prikken foran `.etikett` og `.pille`, altså én gang per seksjon.
3. «Mest valgt»-merket på priskortet, den ene flaten fargen dekker. Teksten
   der er ren hvit og ikke kritt: kritt gir 4,3:1 mot clay og faller under
   kravet, hvit gir 4,8:1.

Clay mot feltet er målt til 3,9:1. Det holder for grafikk (kravet er 3:1) og
holder ikke for løpende tekst (kravet er 4,5:1). Sett derfor aldri brødtekst
i clay på feltet.

**Kritt-fellen.** `--kritt` (og Tailwind-klassene `text-ink` / `text-primary`,
som peker på samme token) er lys tekst, og den er KUN riktig på mørk bakgrunn.
På det lyse feltet er den praktisk talt usynlig: kritt på felt gir en
kontrast langt under lesbar terskel. Denne nøyaktige feilen ble gjort under
redesignet og ga **21 målte kontrastbrudd på én og samme side**, fordi
`text-ink`/`text-primary` ble brukt på komponenter som i virkeligheten stod
på det lyse feltet, ikke på mørk bunn. Sjekk alltid hvilken bakgrunn en
komponent faktisk står på før du velger tekstfarge. Riktig lys-felt-par er
`text-room-ink` (se seksjon 6), ikke `text-ink` eller `text-primary`.

## 3. Typography

**Suisse Int'l** (Swiss Typefaces, vekt 300/400/600/700, selvhostet fra
`public/fonts/`) bærer nesten all tekst på siden: overskrifter, ingress,
brødtekst, knapper, etiketter, navigasjon. Kontrast lages med vekt og
størrelse, ikke med flere familier.

**GT Sectra Fine** (Grilli Type) slipper til nøyaktig to steder: sitatet i
`.sitatkort blockquote` og pristallene i `.pris .tall`. Aldri et tredje sted.
Det er det eneste antikva-innslaget på hele siden, og det er rasjonert med
vilje slik at det beholder vekten av et unntak.

**Plus Jakarta Sans, vekt 800** er låst til ordmerket alene, under
CSS-navnet `Merke`. Den brukes ingen andre steder på siden.

`font-synthesis: none` står satt globalt på `body`. Ingen falsk halvfet eller
kursiv noe sted, siden Suisse er levert som faste vektfiler og ikke en
variabel font.

**Lisenssperre.** Suisse Int'l og GT Sectra Fine, slik filene ligger i
`public/fonts/` nå, er ikke lisensiert for kommersiell bruk. Se
`FONTLISENS.md` i repo-roten og advarselen øverst i `src/index.css`. Dette er
en byggesperre for hele branchen, ikke bare en fotnote her.

### Hierarki
- **Wordmark** (Merke, 800, lowercase, tracking −0,035em): «oppskalert.» i
  toppnavigasjon og bunntekst, samt vannmerket blåst opp bak hero-h1.
- **Hero** (Suisse, **300**, `clamp(2,0625rem, 8,4vw, 5,25rem)`, line-height 1,
  tracking −0,028em): forsidens h1 alene.
- **Sidetopp** (Suisse, **300**, `clamp(2rem, 5,2vw, 3,75rem)`, line-height 1,02,
  tracking −0,028em): h1 på undersider som `/arbeid`, `/priser`.
- **Seksjonsoverskrift** (Suisse, **300**, `clamp(1,5rem, 3,2vw, 2,375rem)`,
  line-height 1,12, tracking −0,022em): h2 i introduksjon, seksjonstopp, FAQ.
- **Tittel** (Suisse, 600, 1,0625rem, tracking −0,012em): kortoverskrifter i
  tjenestekort.
- **Brødtekst** (Suisse, 400, `clamp(0,9375rem, 0,3vw + 0,875rem, 1rem)`,
  line-height 1,6): all løpende tekst.
- **Etikett** (Suisse, 400, 0,8125rem, ingen sperring, ingen VERSALER): status-
  piller, brødsmuler, kort metatekst.
- **Sitat** (SectraFine, 400, `clamp(1,25rem, 2,9vw, 2rem)`, line-height 1,34,
  tracking −0,018em): kun testimonial-sitatet.
- **Pristall** (SectraFine, 400, `clamp(2,25rem, 4,5vw, 3rem)`, line-height 1,
  tracking −0,025em): kun tallet i priskortene, valutategn og periode ved
  siden av står i Suisse.

### Navngitte regler

**SectraFine er rasjonert.** Antikvaen får to og bare to jobber: sitatet og
pristallet. Legg den aldri på en overskrift, en knapp eller en etikett.
Overforbruk fjerner nøyaktig den vekten unntaket har i dag.

**Display står i 300, aldri i 700.** Vekten lå på 700 i åtte regler fram til
24. august 2026. Målt mot referansebiblioteket er 700 malvekten: urban.partners,
malling.no og de øvrige målte sidene ligger alle på 300, og det samme gjør de
dyre konkurrentene i samme marked. Vekten bor nå i `--display-vekt` i `:root`,
sammen med `--display-sperre` (−0,022em) og `--display-sperre-stor` (−0,028em).
Sperringen løsnet samtidig, fordi −4 % på en tynn vekt lukker nøyaktig den luften
vekten er valgt for. Kontrasten lages av avstanden ned til `.tjeneste h3` på 600,
altså to vekter og ingenting imellom, slik malling.no gjør det.

**Ingen sperret VERSAL-eyebrow.** Etiketter (`.etikett`) står med vanlig
bokstavform og en liten prikk foran, aldri i sperret store bokstaver. Det er
et bevisst brudd med det forrige systemet og med den generiske «byrå-siden»-
looken forøvrig.

## 4. Elevation

Flatt som standard. Dybde kommer av tone (hvitt kort på blekt felt) og
hårfine kanter (`--felt-kant`, `--blekk-kant`), ikke av en skyggeskala.
Tjenestekort, priskort, faktapanelet og sitatkortet har alle null skygge i
hviletilstand. Sitatkortet er hvitt med hårstrek som de andre, ikke mørkt.

Kun to komponenter har en ekte `box-shadow`, og begge har en fysisk grunn til
det:

- **Nettleserrammen** (`.ramme`, rundt kundeskjermbildene):
  `0 0 0 1px rgba(18,17,29,.09), 0 1,25rem 2,5rem -1,5rem rgba(18,17,29,.28)`
  i ro, dypere på hover sammen med et løft på `-4px`. Den fortjener skyggen
  fordi den fremstiller et ekte, fysisk nettleservindu.
- **Dropdown-menyen** (`.meny-liste`, mobilnavigasjonen):
  `0 1,5rem 3rem -1,5rem rgba(18,17,29,.35)`. Den fortjener skyggen fordi den
  bokstavelig talt flyter over resten av siden.

### Navngitt regel

**Fortjent skygge.** En `box-shadow` er reservert de to stedene noe faktisk
er løftet fysisk over resten av flaten: skjermbilde-rammen og en flytende
meny. Trenger et flatt innholdskort mer hierarki, er svaret en kant eller en
tonevalg, ikke en skygge.

**Fire radier, ikke seks.** Målt 23. august 2026 hadde forsiden alene seks
ulike hjørneradier: 2, 5,6, 8, 14, 22 og 32 px. Priskortene sto i 32 fordi
Tailwind hadde sin egen skala (`2xl: 2rem`), mens tjenestekortene rett under
sto i 14 fra CSS-en. To radier på samme skjerm leses som to design limt
sammen. Skalaen er nå fire verdier, og de heter det samme begge steder:

| Bruk | Token | Tailwind |
|---|---|---|
| Klikkflater, menylenker | `--rund-liten` 8px | `rounded-liten` |
| Kort, rammer, felt | `--rund` 14px | `rounded-kort` |
| Store paneler, sitatkort | `--rund-stor` 22px | `rounded-flate` |
| Piller og knapper | 999px | `rounded-full` |

`2xl`, `3xl` og `4xl` står igjen i `tailwind.config.js` fordi demosidene under
`/eksempler` bruker dem som sin egen stil. De skal ikke arve skallets hjørner,
og skallet skal ikke bruke dem.

**Skjermbilder skytes i to oppløsninger.** Porteføljebildene er den eneste
fotografien på siden. De lå i 640 px bredde og ble vist på 646, altså halv
oppløsning på enhver 2x-skjerm. Hvert bilde finnes nå som `<navn>.webp` (1x)
og `<navn>@2x.webp`, og `toganger()` i `site.js` bygger `srcSet`. Da slipper
1x-skjermer den tunge fila. Legger du inn et nytt prosjekt, skyt begge to.

## 5. Components

### Knapper
Én komponent, `.knapp`, pille-formet (`border-radius: 999px`) og lik overalt
i markup. Som standard er bakgrunnen `--blekk` og teksten `--kritt`, altså en
mørk pille selv på det lyse feltet: dette er en av de tre stedene mørkt
faktisk vises. På hover glir en hvit flate opp bakfra (`translateY(101% → 0)`
på 0,4s) og teksten går til blekk. Står knappen inni en mørk seksjon
(`.paa-blekk`), snus paletten: bakgrunn kritt, tekst blekk, og hover-flaten
blir `--prikk-lys` i stedet for hvit, altså punktumfargen igjen.

### Piller og etiketter
`.pille` er en tynn, kantet pille med en liten pulserende prikk foran
(`.lys`, `puls` 2,6s), brukt til statuslinjer («Se mer ↓», kapasitetsvisning).
Prikken bruker `--prikk` på lyst felt og `--prikk-lys` på mørkt. `.etikett`
er samme idé uten kant: en liten fylt prikk foran vanlig, usperret tekst.

### Navigasjon
`.topp` er sticky, feltfarget (ikke frostet glass som i forrige system), med
lenker som får en tynn understrek på hover og aktiv side. Under 56rem
kollapser lenkene til en rund menyknapp (`.meny`) som åpner en hvit
dropdown med skygge (se seksjon 4).

### Hero
Sentrert og innholdshøy, ikke skjermhøy. `.hero` har ingen `min-height:
100vh` noe sted i CSS-en, høyden er ren padding
(`clamp(3,5rem, 8vw, 7rem)` topp, `clamp(2rem, 4vw, 3rem)` bunn). Bak
overskriften ligger ordmerket blåst opp til vannmerke i `--felt-dyp`
(`.vannmerke`), IKKE i punktumfargen: `.vannmerke i { color: inherit }`
overstyrer punktum-regelen med vilje, fordi et 23rem-stort oransje punktum
ville blitt en fargeklosse midt i heroen. Det er det ene stedet aksenten
bevisst blir nøytralisert igjen.

### Kort
Tre kortvarianter, alle på hvitt (`--hvit`) mot det blekke feltet, alle uten
skygge i ro:
- **Tjenestekort** (`.tjeneste`): 14px-radius, kant som dukker opp først på
  hover. Ikonet står på samme linje som tittelen, ikke i egen rad over den.
- **Priskort** (`.pris`): samme radius, fremhevet variant får en 1px
  blekk-kant, aldri en aksentkant.
- **Faktapanel** (`.fakta`, på case-sider): 22px-radius, bakgrunn `--felt`
  i stedet for hvitt, altså den eneste kortformen som IKKE er hvit.

### Sitatkort
`.sitatkort` er et hvitt kort med hårstrek på feltet, 22px-radius. Selve
sitatet står i GT Sectra Fine, som er det eneste som skiller kortet fra de
andre kortformene, og det holder: antikvaen finnes to steder på hele siden.

Kortet var mørkt fram til 24. august 2026. Det ble lysnet fordi det er
sidens største flate etter bunnteksten, og som eneste mørke blokk midt i en
lys side dro den blikket hardere til seg enn innholdet fortjener.

Sliden sentreres i scenen (`align-content: center`). Kilden var festet til
bunnlinjen først, og da ble det et hull på et par hundre piksler midt i
kortet hver gang en kort omtale sto for tur, siden scenen er like høy som
den lengste. Seksjonen `.sitatblokk` har symmetrisk `padding-block`: sto den
på 0 i toppen, begynte feltet nøyaktig der kortet begynner, og kortet så
limt til fargeskiftet ut.

Alle omtalene ligger i DOM-en samtidig, stablet i samme rutenettcelle
(`.sitat-scene` / `.sitat-slide`), og bare den aktive har `opacity: 1`.
Kortet er derfor alltid like høyt som den lengste omtalen, og et bytte
flytter ingenting under seg. Kilden er festet til bunnlinjen med
`grid-template-rows: 1fr auto`, ellers hopper navnet mens teksten toner.

Byttet skjer av seg selv hvert syvende sekund, styrt av `useKarusell` i
`src/lib/`. Den samme hooken driver hero-beviset, som viser de samme
omtalene forskjøvet ett hakk. Klokka står stille ved `prefers-reduced-motion`
og pauser på hover og fokus.

### Nettleserramme (arbeid)
`.ramme` er stedet all faktisk farge på siden kommer fra: et hvitt, skygget
vindu som ruller sakte gjennom et ekte fullsides skjermbilde av
kundeprosjektet. Se seksjon 4 for skyggeverdien. Dette er selve beviset
ingen-aksent-regelen bygger på.

### Nummerert liste, to bruksmåter
`.nummerert` brukes to steder med to ulike regler. På forsidens
introduksjonsliste er markørene ORD (Arbeid, Pris, Prosess, Neste), ikke tall,
fordi listen er navigasjon og ikke en sekvens. På `/metode` beholder samme
komponent varigheter som markør («3 virkedager», «1–2 uker»), fordi der ER
det en ekte rekkefølge. `(01) (02) (03)`-tallmarkører som ren pynt er en
anti-referanse, se `PRODUCT.md`, og ble aktivt fjernet fra forsiden under
redesignet av nøyaktig denne grunnen.

### Bunntekst
Den tredje mørke sonen. `.bunn` er blekk med kritt-tekst, og avsluttes med
ordmerket i full bredde, skalert med `clamp()` i vw og beskåret av sidekanten.
CTA-lenken (`.bunn-post`) får en punktum-farget understrek på hover.

### Punktum-regelen: den fulle sannheten

Punktumet i ordmerket er systemets ENESTE tiltenkte aksentbruk, og det skal
forbli slik i alt nytt arbeid. Men et grep gjennom `src/index.css` viser at
tokenet `--prikk` / `--prikk-lys` i dag faktisk brukes fire steder, ikke ett:

1. `.merke i`, ordmerkets eget punktum, lyst felt (clay)
2. `.paa-blekk .merke i`, samme punktum på mørk bunn (peach)
3. `.pille .lys`, den pulserende statusprikken (samme signaturgrep i
   miniatyr, ikke en ny fargeflate)
4. `.paa-blekk .knapp::before`, hover-flaten på knapper i mørke seksjoner
   (peach i stedet for hvit)
5. `.bunn-post:hover`, punktum-farget understrek på bunntekstens CTA-lenke

De fire siste er varianter av samme idé (en liten, levende detalj eller et
hover-avslør), ikke en ny, selvstendig aksentbruk, men de bør stå oppført her
slik at en fremtidig økt som griper etter `var(--prikk-lys)` vet at flere
steder allerede bruker den, i stedet for å anta at ordmerket er alene om det.

## 6. Tailwind-kobling

Kodebasen bruker både rene CSS-klasser fra `@layer components` (`.knapp`,
`.pille`, `.tjeneste` osv.) og Tailwind-utilities på de sidene som ikke er
bygget om ennå. Tailwind-navnene fra forrige system er beholdt, men pekes nå
om til den nye paletten via `rgb(var(--x) / <alpha-value>)` i
`tailwind.config.js`:

| Tailwind-klasse | RGB-token | Faktisk farge | Riktig kontekst |
| --- | --- | --- | --- |
| `bg-background`, `bg-deep` | `--bg`, `--bg-deep` | blekk | mørk bakgrunn |
| `text-primary`, `text-ink`, `darkText` | `--ink` | kritt | tekst KUN på mørk bakgrunn |
| `bg-room`, `bg-room-deep` | `--room`, `--room-deep` | felt / felt-dyp | lys bakgrunn |
| `text-room-ink` | `--room-ink` | blekk | tekst på lys bakgrunn |
| `bg-surface` | `--surface` | hvit | løftede kort |
| `text-accent`, `bg-accent` | `--signal` | prikk-lys | definert, men ikke i bruk i JSX ennå, punktumet styles i dag av `.merke`-klassen direkte |
| `text-room-signal` | `--room-signal` | prikk | samme, definert men ubrukt i JSX |
| `highlight` | `--signal-hi` | banana cream, `#fce762` | arv fra forrige system, ikke i bruk i det nye |

Tommelfingerregel: **mørk-par og lys-par bytter aldri plass**. `bg-background`
hører sammen med `text-primary`/`text-ink`. `bg-room` og `bg-surface` hører
sammen med `text-room-ink` (eller bare vanlig `.blekk`-arvet tekstfarge, som
er default på `body`). Se kritt-fellen i seksjon 2 for hva som skjer når de
blandes.

### Kjent Tailwind-feil: `/8` og `/12`

Vilkårlige opasitetsbrøker `/8` og `/12` kompilerer stille til HELT
gjennomsiktig i dette prosjektet, verifisert med en isolert build-test.
`/5`, `/10`, `/15`, `/20`, `/40`, `/70` og `/80` fungerer som forventet. Bruk
aldri `/8` eller `/12` på en fargeklasse her, verken på `bg-*/opacity` eller
`text-*/opacity`. Skal du ha en opasitet i det området, bruk `/10` eller `/15`
i stedet og juster om nødvendig.

## 7. Do's and Don'ts

### Gjør:
- **Hold skallet fargeløst.** To nøytraler og ett blekk. All farge kommer fra
  kundeskjermbildene i nettleserrammene (ingen-aksent-regelen).
- **Sjekk bakgrunnen før du velger tekstfarge.** `--kritt` / `text-ink` /
  `text-primary` er kun for mørk bunn. Bruk `text-room-ink` eller arvet
  `.blekk`-tekst på feltet og på hvitt (kritt-fellen).
- **Ration GT Sectra Fine** til sitatet og pristallet. Ikke et tredje sted.
- **Bruk ord, ikke tall, som markør** i en navigasjonsliste. Tall er kun
  riktig når listen er en ekte sekvens med varighet, som på `/metode`.
- **Bruk skygge kun på nettleserrammen og dropdown-menyen.** Alt annet får
  dybde av tone og kant.
- **Bruk `/10` eller `/15` i stedet for `/8` eller `/12`** på opasitetsbrøker,
  se den kjente Tailwind-feilen i seksjon 6.

### Ikke:
- **Ikke legg til en aksentflate, gradient eller fargekant** i skallet selv.
  Punktumet i ordmerket er det eneste unntaket, og det er allerede rasjonert
  helt til kanten, se seksjon 5.
- **Ikke bruk `text-ink`/`text-primary` på det lyse feltet eller på hvite
  kort.** Dette produserte 21 målte kontrastbrudd på én side under
  redesignet.
- **Ikke sperr etiketter i VERSALER.** `.etikett` bruker vanlig bokstavform
  med en liten prikk foran.
- **Ikke deploy denne branchen** før Suisse Int'l og GT Sectra Fine er
  lisensiert og filene i `public/fonts/` byttet ut. Se `FONTLISENS.md`.
- **Ikke bruk `/8` eller `/12`** på en opasitetsbrøk i Tailwind i dette
  prosjektet, de kompilerer til usynlig.
