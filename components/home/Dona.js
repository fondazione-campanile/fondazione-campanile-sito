import Link from 'next/link';
import Scrittura from '@/components/Scrittura';

export default function Dona() {
  return (
    <section id="dona" className="section section--terracotta-scuro dona" aria-labelledby="dona-titolo">
      <div className="dona__testa">
        <Scrittura id="dona-titolo" className="section__title">Fai una donazione</Scrittura>
        <p className="fascia fascia--sospesa fascia--avorio">Ogni gesto costruisce un futuro</p>
      </div>

      <div className="dona__scheda" data-rivela style={{ '--ritardo': '0.2s' }}>
        <p className="dona__frase">Con una donazione diventi parte di questo progetto: ci aiuti a dare a chi è più fragile una casa, un lavoro, una comunità.</p>
        <Link className="dona__pulsante" href="/donazioni">Dona ora</Link>
      </div>

      <p className="dona__nota" data-rivela style={{ '--ritardo': '0.3s' }}>
        Puoi donare con carta di credito o con bonifico bancario. Per ogni donazione ricevi una ricevuta fiscale via email.
      </p>
    </section>
  );
}