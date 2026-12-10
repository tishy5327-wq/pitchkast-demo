export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">
        <div className="footer__top">
          <a href="#showcase" className="footer__brand">
            <span className="footer__mark">PK</span>
            <span className="footer__text">PitchKast</span>
          </a>

          <nav aria-label="Footer navigation">
            <ul className="footer__list">
              <li>
                <a href="#opportunity" className="footer__link">The Opportunity</a>
              </li>
              <li>
                <a href="#narrative" className="footer__link">Narrative</a>
              </li>
              <li>
                <a href="#positioning" className="footer__link">Services</a>
              </li>
              <li>
                <a href="#proof" className="footer__link">Track Record</a>
              </li>
              <li>
                <a href="#formats" className="footer__link">Formats</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {year} PitchKast. Founder Identity &amp; Digital Authority. · Developed by Shah Tishy
          </p>
          <a
            href="https://www.linkedin.com/in/sohamgoelsg/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
