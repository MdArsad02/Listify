
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>Listify<span>.</span></h2>

          <p>
            Discover amazing products, connect with sellers,
            and find exactly what you need with Listify.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Twitter">𝕏</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
          <a href="/sell">Sell Product</a>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h3>Popular Categories</h3>
          <a href="/category/mobiles">Mobiles</a>
          <a href="/category/electronics">Electronics</a>
          <a href="/category/fashion">Fashion</a>
          <a href="/category/vehicles">Vehicles</a>
          <a href="/category/furniture">Furniture</a>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>
          <p>✉ support@listify.com</p>
          <p>☎ +91 98765 43210</p>
          <p>📍 Bengaluru, India</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 Listify. All rights reserved.</p>

        <div>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
