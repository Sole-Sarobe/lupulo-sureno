function Contacto() {
  return (
    <div className="info-page">
      <h2>Contacto</h2>

      <form className="contact-form">
        <input type="text" placeholder="Nombre" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Escribí tu mensaje"></textarea>
        <button type="submit" className="btn-primary">Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;