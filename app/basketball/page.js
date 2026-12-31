import Link from "next/link";
import { contact, sedes } from "@/data/leagueData";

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
            <Link className="secondary-btn" href="/informacion#basketball">Costos e información</Link>
          </div>
        </div>
      </section>
      <section className="page-section basketball-details">
        <div className="container">
          <div className="section-head"><p className="eyebrow">Spartans League Basketball</p><h2>Nos vemos en la cancha</h2></div>
          <div className="grid grid-3">
            <div className="card highlight"><span className="badge">Día</span><h3>Sábados de 8:00 a 13:00</h3><p>Jornadas sin descansos programados para los equipos; la meta es contar con 12 equipos.</p></div>
            <div className="card"><span className="badge">Cancha</span><h3>Gym 1 · Euro Valle</h3><p>{sedes[0].direccion}</p><a className="secondary-btn" href={sedes[0].mapa} target="_blank" rel="noreferrer">Ver ubicación en Google Maps</a></div>
            <div className="card"><span className="badge">Inscripción</span><h3>$7,500 MXN</h3><p>50% en jornada 1 y 50% en jornada 4. Pago con tarjeta o efectivo.</p><Link className="secondary-btn" href="/informacion#basketball">Ver información</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
