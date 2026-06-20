function Footer() {
  const currentYear = 2024; // As specified in the requirements "© 2024 Go Business"

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h4>Go Business</h4>
          <p className="footer-tagline">Empowering business expansion through smart referrals.</p>
        </div>
        
        <div className="footer-links">
          <a href="#about" className="footer-link">About</a>
          <a href="#privacy" className="footer-link">Privacy</a>
        </div>
        
        <div className="footer-copy">
          &copy; {currentYear} Go Business
        </div>
      </div>
    </footer>
  );
}

export default Footer;
