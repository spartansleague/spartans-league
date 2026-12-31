import Link from "next/link";
import { contact } from "@/data/leagueData";

export const metadata = {
  title: "Basketball | Spartans League",
  description: "Conoce Spartans League Basketball: sábados por la mañana en Gym 1.",
};

export default function BasketballPage() {
  return (
    <>
      <section className="basketball-hero page-section">
        <div className="container basketball-hero-content">
          <p className="eyebrow">Un nuevo juego, la misma pasión</p>
          <h1>Spartans League <span>Basketball</span></h1>
          <p className="lead">La liga crece. Prepárate para vivir el basketball con Spartans League.</p>
          <div className="hero-actions">
            <a className="primary-btn" href={contact.whatsappLink} target="_blank" rel="noreferrer">Pedir información</a>
            <Link className="secondary-btn" href="/contacto">Contacto</Link>
          </div>
        </div>
      </section>
      <section className="page-section basketball-details">
        <div className="container">
          <div className="section-head"><p className="eyebrow">Spartans League Basketball</p><h2>Nos vemos en la cancha</h2></div>
          <div className="grid grid-3">
            <div className="card highlight"><span className="badge">Día</span><h3>Sábados</h3><p>Jugamos por la mañana.</p></div>
            <div className="card"><span className="badge">Cancha</span><h3>Gym 1</h3><p>La sede de nuestra liga de basketball.</p></div>
            <div className="card"><span className="badge">Más información</span><h3>Próximamente</h3><p>Compartiremos horarios, equipos y detalles del torneo cuando estén confirmados.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
