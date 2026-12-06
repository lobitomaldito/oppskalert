import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Shell } from '../components/Layout';
import FAQ from '../components/FAQ';
import { PilHoyre } from '../components/Ikon';
import { track } from '../lib/analytics';
import { useReveal } from '../lib/useReveal';
import { kontakt, lagBrodsmuleSchema, landingsSporsmal, prismodeller, ruter } from '../lib/site';

/* «Hvilken pakke passer for deg?» (6.12.2026). Lages mest for å lenkes i
   følgemailene til leads som lurer på hva som skiller nivåene: Search
   Console viste 0 klikk på SEO-søkene til 1.12.2026, så siden er ikke
   skrevet for å vinne et søkeord. /priser eier prisene, /vanlige-sporsmal
   eier Google-profilen og eierskapet; her lenkes det dit.

   Ingen FAQPage-schema: Google sluttet å vise FAQ-resultater 7.5.2026
   (seo/underside-oppskrift.md punkt 7). Brødsmulene sier at siden hører
   under /priser. */

const RUTE = `${ruter.priser}/hvilken-pakke`;
const pakke = (id) => prismodeller.find((p) => p.id === id);

/* Veiviseren: «Trenger du X? Da anbefaler jeg Y». Hvert behov peker på det
   minste nivået som dekker det. Krysser du av flere, vinner det største,
   fordi hvert nivå har alt i nivået under. Seks valg, ikke flere (regel 2). */
const BEHOV = [
  { id: 'design', tekst: 'Nytt design på sidene du har, med tekstene du har', pakke: 'enkel' },
  { id: 'redigere', tekst: 'Å endre tekst og bilder selv', pakke: 'enkel' },
  { id: 'funnet', tekst: 'Å bli funnet når noen søker på det du gjør', pakke: 'medium' },
  { id: 'tekster', tekst: 'Nye tekster på alle sidene, så du slipper å skrive dem', pakke: 'medium' },
  { id: 'verktoy', tekst: 'Priskalkulator, booking eller et annet verktøy for henvendelser', pakke: 'komplett' },
  { id: 'rapport', tekst: 'Hjelp med søk i tre måneder, med en rapport hver måned', pakke: 'komplett' },
];
const REKKE = ['enkel', 'medium', 'komplett'];

const Veiviser = () => {
  const container = useReveal(60);
  const [valgt, setValgt] = useState([]);
  const anbefalt = valgt.length
    ? pakke(REKKE[Math.max(...valgt.map((id) => REKKE.indexOf(BEHOV.find((b) => b.id === id).pakke)))])
    : null;

  const veksle = (id) => {
    const neste = valgt.includes(id) ? valgt.filter((v) => v !== id) : [...valgt, id];
    setValgt(neste);
    track('pakkeveiviser_valg', { behov: id, antall: neste.length });
  };

  return (
    <section ref={container} className="seksjon pt-0">
      <div className="wrap">
        <div data-reveal className="velger inn">
          <fieldset className="velger-sp er-aktiv">
            <legend>Trenger du …</legend>
            <div className="velger-valg">
              {BEHOV.map((b) => (
                <button key={b.id} type="button" className="velger-rad" aria-pressed={valgt.includes(b.id)} onClick={() => veksle(b.id)}>
                  <span className="velger-bokstav" aria-hidden="true">{valgt.includes(b.id) ? '✓' : ''}</span>
                  {b.tekst}
                </button>
              ))}
            </div>
          </fieldset>
          {/* aria-live: anbefalingen leses opp når den endrer seg. */}
          <div className="velger-res mt-8" aria-live="polite">
            {anbefalt ? (
              <div>
                <p className="velger-res-tittel">Da anbefaler jeg {anbefalt.navn}.</p>
                <p className="velger-res-tekst">
                  {anbefalt.tagline} {anbefalt.fast ? '' : 'Fra '}{anbefalt.fra} kr eks. mva, én gang, eller
                  {anbefalt.fast ? ' ' : ' fra '}{anbefalt.mnd} kr i måneden med leie til eie, uten binding.
                </p>
                <p className="velger-res-lenker">
                  <Link to={ruter.priser} onClick={() => track('pakkeveiviser_priser_klikket', { pakke: anbefalt.id })}>
                    Se hva som er med i {anbefalt.navn} <PilHoyre className="pil" />
                  </Link>
                  <button type="button" className="velger-tilbake" onClick={() => setValgt([])}>Start på nytt</button>
                </p>
              </div>
            ) : (
              <p className="velger-res-tekst">Velg det du trenger, så ser du her hvilket nivå jeg anbefaler.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const PakkePage = () => {
  const topp = useReveal(60);
  const [enkel, synlig, oppskaler] = REKKE.map(pakke);
  return (
    <Shell>
      <SEO
        title="Hvilken pakke passer for deg?"
        description={`Enkel ${enkel.fra} kr, Synlig ${synlig.fra} kr eller Oppskaler fra ${oppskaler.fra} kr. Svar på hva som er med i hvert nivå, SEO, Google-profil og leie til eie.`}
        keywords={['hvilken nettsidepakke', 'nettside pakke', 'leie til eie nettside']}
        canonical={`https://oppskalert.no${RUTE}`}
        jsonLd={lagBrodsmuleSchema([
          { navn: 'Priser', rute: ruter.priser },
          { navn: 'Hvilken pakke passer for deg?', rute: RUTE },
        ])}
      />
      <section ref={topp} className="wrap sidetopp">
        <p data-reveal className="etikett inn">Priser</p>
        <h1 data-reveal className="inn" style={{ '--d': '60ms' }}>Hvilken pakke passer for deg?</h1>
        <p data-reveal className="inn" style={{ '--d': '140ms' }}>
          Enkel, {enkel.fra} kr, gir deg alle sidene du har i dag i nytt design, med tekstene du har.
          Synlig, {synlig.fra} kr, har i tillegg tekstene skrevet om for det kundene dine søker på.
          Oppskaler, fra {oppskaler.fra} kr, legger til et verktøy for henvendelser og tre måneder SEO.
          Alle priser er eks. mva.
        </p>
      </section>
      <Veiviser />
      <FAQ
        tittel="Spørsmål"
        uthevet="om nivåene."
        sporsmal={landingsSporsmal.pakke}
      />
      <section className="seksjon pt-0">
        <div className="wrap">
          <p className="font-body text-room-ink/70 max-w-[52ch]">
            Står ikke svaret ditt her, ring meg på{' '}
            <a href={`tel:${kontakt.tel}`} className="text-room-ink underline underline-offset-4" onClick={() => track('pakkeside_ring')}>{kontakt.telefon}</a>{' '}
            eller skriv til{' '}
            <a href={`mailto:${kontakt.epost}`} className="text-room-ink underline underline-offset-4">{kontakt.epost}</a>.
            Alle nivåene sammenlignet rad for rad står på{' '}
            <Link to={ruter.priser} className="text-room-ink underline underline-offset-4">prissiden</Link>.
          </p>
        </div>
      </section>
    </Shell>
  );
};

export default PakkePage;
