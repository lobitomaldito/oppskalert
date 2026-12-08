import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { Shell } from '../components/Layout';
import Arbeider from '../components/Arbeider';
import BransjeEksempler from '../components/BransjeEksempler';
import DemoSkjema from '../components/DemoSkjema';
import JaTakkPopup, { jaTakkK } from '../components/JaTakkPopup';
import SitatKarusell from '../components/SitatKarusell';
import { useReveal } from '../lib/useReveal';
import { kontakt, prosjekter } from '../lib/site';
import { track } from '../lib/analytics';
import { PilHoyre } from '../components/Ikon';

const arbeidSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Nettsider bygget av Oppskalert',
  url: 'https://oppskalert.no/arbeid',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: prosjekter.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.navn,
      url: p.url,
    })),
  },
};

/* Lenken i kald mail og purring (ringeappen, api/track.ts) får `?fra=utkast` og
   `bransje=` når mottakeren ikke er i salgspipen. Mailen sier at utkastet er laget og
   ber om et ja. Før 2. des 2026 møtte siden dem med «Få et gratis utkast» og et
   skjema, altså en bestilling av noe mailen sa var gjort: 0 av 84 mailklikk startet
   skjemaet, og 40 forlot siden innen 10 sekunder (PostHog, 8. nov til 1. des).
   Bransjen legger deres egne kundesider øverst. Uten parametre er siden som før. */
const BRANSJE_FORST = {
  terapi: ['terapihusene', 'samtaleverkstedet', 'katrin-brubakk', 'gunn-finnby', 'hfordeg', 'lillebekk', 'prana-yoga'],
  handverk: ['gti', 'jakobsen-takst', 'woxen-hage'],
  coach: ['melanie-dahl', 'katrin-brubakk', 'steinar-husby', 'cecile-moroni', 'tore-sunde-rasmussen', 'alpha-negotiations'],
};

const SvarPaMailen = ({ className = '', apne }) => (
  <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
    {apne ? (
      <>
        <p className="font-sans font-bold text-lg w-full sm:w-auto">Vil du se utkastet til den nye siden din?</p>
        <button type="button" className="knapp" onClick={apne}>Ja takk <PilHoyre className="pil" /></button>
      </>
    ) : (
      <p className="font-sans font-bold text-lg w-full sm:w-auto">Vil du se utkastet? Svar ja på mailen, så sender jeg deg lenken.</p>
    )}
    <a
      href={`tel:${kontakt.tel}`}
      onClick={() => track('arbeid_cta_klikket', { knapp: 'ring', fra: 'utkast' })}
      className="min-h-11 inline-flex items-center font-sans text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
    >
      eller ring {kontakt.telefon}
    </a>
  </div>
);

const ArbeidPage = () => {
  const container = useReveal(80);
  const [sok] = useSearchParams();
  const fraUtkast = sok.get('fra') === 'utkast';
  const forst = BRANSJE_FORST[sok.get('bransje')] ?? [];
  // k kommer bare med fra=utkast, se JaTakkPopup.jsx. Huskes i fanen, så popupen
  // også følger med når de går tilbake hit via en case-side.
  const k = jaTakkK(fraUtkast ? sok.get('k') : null);
  const popup = useRef(null);
  const apne = k ? () => popup.current?.apne() : undefined;

  return (
    <Shell>
      <SEO
        title="Arbeid"
        description="Ekte nettsider i drift for norske bedrifter, pluss konsept-eksempler for ulike bransjer. Se hva jeg har bygget."
        keywords={['nettside portefølje norge', 'webdesign eksempler', 'nettside bedrift']}
        canonical="https://oppskalert.no/arbeid"
        jsonLd={arbeidSchema}
      />

      <div ref={container}>
        {/* Sidetoppen med stor overskrift og ingress er tatt ut: den skjøv
            det første prosjektet under folden, og siden er til for å vise
            prosjektene. H1-en står igjen for skjermlesere og søkemotorer,
            så siden fortsatt har en overskrift over h2-ene i rutenettet. */}
        <h1 className="skjult">Sider jeg har bygget</h1>

        <section className="hvit">
          <div className="wrap seksjon">
            {/* Alle prosjekter med en fangst, ikke bare de seks med case-side.
                h2 fordi seksjonen ikke har noen egen H2 over rutenettet. */}
            {fraUtkast && <SvarPaMailen className="mb-10" apne={apne} />}
            <Arbeider antall={prosjekter.length} nivaa={2} reveal forst={forst} />
            {/* Handling rett under rutenettet (25.11.2026). De fleste kommer hit
                fra lenken i purringen, og skjemaet nederst ligger bak sitatet og
                bransjeeksemplene. Knappen hopper ned til skjemaet, telefonen er
                for håndverkerne, som er de fleste som klikker. */}
            {fraUtkast ? <SvarPaMailen className="mt-12" apne={apne} /> : (
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="font-sans font-bold text-lg w-full sm:w-auto">Vil du ha et gratis utkast av din side?</p>
              <a href="#bestill-demo" className="knapp" onClick={() => track('arbeid_cta_klikket', { knapp: 'utkast' })}>
                Få et gratis utkast <PilHoyre className="pil" />
              </a>
              <a
                href={`tel:${kontakt.tel}`}
                onClick={() => track('arbeid_cta_klikket', { knapp: 'ring' })}
                className="min-h-11 inline-flex items-center font-sans text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                eller ring {kontakt.telefon}
              </a>
            </div>
            )}
          </div>
        </section>

        <section className="sitatblokk" style={{ paddingTop: 'var(--luft)' }}>
          <div className="wrap">
            <SitatKarusell className="paa-blekk" data-reveal />
          </div>
        </section>
      </div>

      {/* Begge ber om et nytt utkast. Den som kommer fra mailen har allerede ett. */}
      {k && <JaTakkPopup ref={popup} k={k} />}

      {!fraUtkast && <BransjeEksempler />}

      {!fraUtkast && (
        <DemoSkjema
          tittel="Vil du se hvordan"
          uthevet="din kan bli?"
          lede="Jeg bygger et ferdig utkast med ditt innhold, helt uforpliktende. Liker du det ikke, koster det ingenting."
        />
      )}
    </Shell>
  );
};

export default ArbeidPage;
