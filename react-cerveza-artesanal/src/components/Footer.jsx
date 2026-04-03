import footerBg from "../assets/footer-bg.png";

function Footer() {
  return (
    <footer
      className="footer"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="footer-overlay"></div>
    </footer>
  );
}

export default Footer;