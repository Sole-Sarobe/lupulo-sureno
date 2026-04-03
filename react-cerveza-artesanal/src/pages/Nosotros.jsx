import aboutBg from "../assets/about-bg.png";

function Nosotros() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <p className="about-kicker">Nuestra historia</p>
        <h2>Lúpulo Sureño</h2>
        <p className="about-lead">
          Cervezas artesanales con identidad propia, inspiradas en el sur y en
          la pasión por compartir una buena birra.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>Origen</h3>
          <p>
            Nacimos con la idea de crear una marca que combine lo artesanal con
            sabores auténticos, cuidando cada detalle del proceso.
          </p>
        </div>

        <div className="about-card">
          <h3>Filosofía</h3>
          <p>
            Creemos que cada cerveza cuenta una historia. Por eso buscamos
            equilibrio, personalidad y calidad en cada estilo.
          </p>
        </div>

        <div className="about-card">
          <h3>Experiencia</h3>
          <p>
            Queremos que cada persona encuentre una cerveza para su momento:
            intensa, suave, tostada o refrescante.
          </p>
        </div>
      </div>

      <div
        className="about-highlight-banner"
        style={{ backgroundImage: `url(${aboutBg})` }}
      >
        <div className="about-highlight-overlay">
          <h3>Más que una cerveza</h3>
          <p>
            En Lúpulo Sureño buscamos transmitir una experiencia. Desde una IPA
            con carácter hasta una Honey Beer suave y amable, cada receta está
            pensada para disfrutar y compartir.
          </p>
        </div>
      </div>

      <div className="about-stats-row">
        <div className="stat-box">
          <span>6</span>
          <p>Estilos</p>
        </div>

        <div className="stat-box">
          <span>100%</span>
          <p>Artesanal</p>
        </div>

        <div className="stat-box">
          <span>SUR</span>
          <p>Identidad</p>
        </div>
      </div>
    </section>
  );
}

export default Nosotros;