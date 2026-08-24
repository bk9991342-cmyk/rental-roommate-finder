import { Link } from "react-router-dom";
import { Home, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section">
          <Link to="/" className="footer-logo">
            🏠 RentMate
          </Link>

          <p>
            Find rental properties and compatible roommates
            based on your location, budget, and lifestyle.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">
            <Home size={16} />
            Home
          </Link>

          <Link to="/properties">
            Properties
          </Link>

          <Link to="/roommates">
            Roommates
          </Link>

          <Link to="/favorites">
            Favorites
          </Link>

          <Link to="/compare">
            Compare
          </Link>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>
            <Mail size={16} />
            support@rentmate.com
          </p>

          <p>
            <Phone size={16} />
            +91 98765 43210
          </p>

          <p>
            <MapPin size={16} />
            India
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} RentMate. All rights reserved.</p>

        <p>Built with React ❤️</p>
      </div>
    </footer>
  );
}

export default Footer;