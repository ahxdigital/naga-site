// The dark footer: brand mark, link list, and a bottom credit row.
// Fixed content; the copyright year updates itself.
const footerLinks = [
  "Menu",
  "Set Meals",
  "Allergens",
  "Contact",
  "Terms",
  "Privacy",
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">NAGA</div>
            <div className="footer-brand-tag">Indian &amp; Bangladeshi Takeaway</div>
          </div>

          <nav className="footer-links">
            {footerLinks.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {year} Naga Takeaway, Horsford</span>
          <span>
            Ordering powered by <span className="footer-wf">wotFood</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
