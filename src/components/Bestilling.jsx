import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ruter } from '../lib/site';
import { useReveal } from '../lib/useReveal';
import { PilOpp } from './Ikon';
import SpotlightCard from './reactbits/SpotlightCard';
import TextType from './reactbits/TextType';

/* Slik går et prosjekt, vist som en melding som skrives og en side som
   bygges (1.12.2026). Formen er lånt fra reklamen til de store
   AI-selskapene: en skriveboks, en prikk som jobber, og resultatet.

   Første versjon handlet om gratis utkast på 48 timer. Samme dag ba
   Aleksander om å tone det ned: kundene er ikke opptatt av det, og
   forsiden skal vise et etablert firma. Scenen viser derfor veien fra
   første melding til lansert side.

   Meldingen er et eksempel, ikke et sitat fra en kunde. Siden er en
   skisse av fargede blokker og ikke en ekte kundeside, for en ekte side
   under en oppdiktet melding ville vært en løgn.

   Alt i scenen er pynt og skjult for skjermlesere. Det samme står som
   vanlig tekst i avsnittet over. Scenen går én gang når den rulles inn,
   og varer under fem sekunder etter at meldingen er skrevet.

   TextType og SpotlightCard er hentet fra React Bits, se
   components/reactbits/. onTyped er vår egen tilføyelse i TextType. */
const MELDING = 'Hei! Vi trenger en ny nettside og flere henvendelser fra Google.';
const STATUS = [
  'Melding til Oppskalert',
  'Jeg kartlegger hva kundene dine søker etter',
  'Jeg bygger siden',
  'Lansert på ditt eget domene.',
];

const Bestilling = () => {
  const container = useReveal(80);
  const [steg, setSteg] = useState(0);

  useEffect(() => {
    if (steg === 0 || steg >= 3) return;
    const ur = setTimeout(() => setSteg((s) => s + 1), steg === 1 ? 1100 : 2400);
    return () => clearTimeout(ur);
  }, [steg]);

  return (
    <section ref={container} className="seksjon bestilling farge-lilla">
      <div className="wrap">
        <div data-reveal className="seksjonstopp bestilling-topp inn">
          <h2>Fra første melding til <span className="ord-farge">lansert side</span></h2>
          <p>Jeg kartlegger hva kundene dine søker etter, bygger siden rundt det og lanserer den på ditt eget domene. Prisen er avtalt før jeg begynner.</p>
        </div>
        {/* To lag med vilje: useReveal setter .is-visible på det ytterste,
            og React skriver klassen på det innerste på nytt for hvert steg.
            Sto begge på samme element, forsvant scenen ved første steg. */}
        <div data-reveal className="inn" aria-hidden="true" style={{ '--d': '80ms' }}>
        <div className={`scene steg-${steg}`}>
          <SpotlightCard className="skriveboks" theme="light" spotlightColor="#4aa8f9" intensity={0.22} spotlightSize={320}>
            <p className="skriveboks-tekst">
              <TextType
                as="span"
                text={MELDING}
                typingSpeed={34}
                variableSpeed={{ min: 22, max: 60 }}
                loop={false}
                startOnVisible
                cursorCharacter="|"
                onTyped={() => setSteg((s) => (s === 0 ? 1 : s))}
              />
            </p>
            <div className="skriveboks-bunn">
              <span className="skriveboks-status"><i /> {STATUS[steg]}</span>
              <span className="skriveboks-send"><PilOpp /></span>
            </div>
          </SpotlightCard>
          <div className="utkast">
            <div className="utkast-topp"><i /><i /><i /><span>dittfirma.no</span></div>
            <div className="utkast-side">
              <span className="u u-tittel" style={{ '--k': 0 }} />
              <span className="u u-linje" style={{ '--k': 1 }} />
              <span className="u u-linje kort" style={{ '--k': 2 }} />
              <span className="u u-knapp" style={{ '--k': 3 }} />
              <span className="u u-bilde" style={{ '--k': 2 }} />
              <span className="u u-kort a" style={{ '--k': 4 }} />
              <span className="u u-kort b" style={{ '--k': 5 }} />
              <span className="u u-kort c" style={{ '--k': 6 }} />
            </div>
          </div>
        </div>
        </div>
        <p data-reveal className="bestilling-handling inn" style={{ '--d': '160ms' }}>
          <Link className="knapp" to={ruter.kontakt}>Start et prosjekt <PilOpp className="pil" /></Link>
        </p>
      </div>
    </section>
  );
};

export default Bestilling;
