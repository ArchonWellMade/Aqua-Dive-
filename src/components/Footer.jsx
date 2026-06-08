export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="brand"><span className="logo" />Aqua Dive</div>
            <p style={{ maxWidth: 260, color: '#8595ab' }}>
              Professional aquarium design, installation and maintenance for homes and businesses.
            </p>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Design</a></li>
              <li><a href="#services">Installation</a></li>
              <li><a href="#services">Maintenance</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@aquadive.com">hello@aquadive.com</a></li>
              <li><a href="tel:+10000000000">+1 (000) 000-0000</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Aqua Dive. All rights reserved.</span>
          <span>Designed with care.</span>
        </div>
      </div>
    </footer>
  )
}
