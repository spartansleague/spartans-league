import Link from "next/link";
import { sedes } from "@/data/leagueData";
import { reglamentoFutbol } from "@/data/reglamentoFutbol";

export const metadata = { title: "Información y reglamentos | Spartans League", description: "Costos, formas de pago, sedes y reglamentos de Spartans League." };

function Pago({ total, mitad }) {
  return <div className="card payment-card"><span className="badge">Inscripción</span><h3>{total} MXN</h3><p>Pago con tarjeta o efectivo.</p><div className="payment-split"><div><strong>Jornada 1</strong><span>{mitad} MXN · 50%</span></div><div><strong>Jornada 4</strong><span>{mitad} MXN · 50%</span></div></div></div>;
}
function Sede({ sede, subtitulo }) {
  return <div className="card"><span className="badge">{subtitulo}</span><h3>{sede.nombre}</h3><p>{sede.direccion}</p><a className="secondary-btn" href={sede.mapa} target="_blank" rel="noreferrer">Ver ubicación en Google Maps</a></div>;
}
export default function InformacionPage() {
  return <>
    <section className="page-section info-intro"><div className="container"><p className="eyebrow">Todo en un lugar</p><h1>Información y reglas</h1><p className="lead">Consulta costos, pagos, sedes y reglamentos de nuestras ligas.</p><div className="hero-actions"><a className="primary-btn" href="#futbol">Fútbol 7</a><a className="secondary-btn" href="#basketball">Basketball</a></div></div></section>
    <section className="page-section league-info" id="futbol"><div className="container"><div className="section-head"><p className="eyebrow">Spartans League</p><h2>Fútbol 7</h2><p className="lead">Información para las ligas de Campus Valle y Campus Campestre.</p></div>
      <div className="grid grid-3"><Pago total="$8,500" mitad="$4,250"/><Sede sede={sedes[0]} subtitulo="Campus Valle"/><Sede sede={sedes[1]} subtitulo="Campus Campestre"/></div>
      <div className="rules-section"><div className="section-head"><p className="eyebrow">Fútbol 7</p><h2>Reglamento</h2><p className="note">Abre cada sección para consultar las reglas.</p></div><div className="rules-list">{reglamentoFutbol.map((seccion)=><details className="rules-accordion" key={seccion.titulo}><summary>{seccion.titulo}</summary><div className="rules-content">{seccion.contenido.map((item,i)=>item.tipo === "subtitulo" ? <h3 key={i}>{item.texto}</h3> : <p key={i}>{item.texto}</p>)}</div></details>)}</div></div>
    </div></section>
    <section className="page-section league-info" id="basketball"><div className="container"><div className="section-head"><p className="eyebrow">Spartans League</p><h2>Basketball</h2><p className="lead">Una sede: Gym 1 en Colegio Euroamericano Valle.</p></div>
      <div className="grid grid-3"><Pago total="$7,500" mitad="$3,750"/><Sede sede={sedes[0]} subtitulo="Gym 1 · Euro Valle"/><div className="card"><span className="badge">Jornadas</span><h3>Sábados</h3><p>De 8:00 a 13:00. Sin jornadas de descanso para los equipos.</p><p>La meta es contar con 12 equipos.</p></div></div>
      <div className="card rules-pending"><span className="badge">Reglamento</span><h3>Próximamente</h3><p>El reglamento de basketball se publicará cuando esté disponible.</p><Link className="secondary-btn" href="/basketball">Conoce Basketball</Link></div>
    </div></section>
  </>;
}
