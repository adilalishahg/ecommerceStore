import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <Container className="footer-grid">
        <div>
          <h4>Contact info</h4>
          <p>Address: Your address goes here, your demo address.</p>
          <p>Phone: +8800 44338899</p>
          <p>Email: info@example.com</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <Facebook size={15} />
            </a>
            <a href="#" aria-label="Twitter">
              <Twitter size={15} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram size={15} />
            </a>
          </div>
        </div>

        <div>
          <h4>Accounts</h4>
          <ul>
            <li>
              <Link href="/admin">My Account</Link>
            </li>
            <li>
              <Link href="/shop">Search</Link>
            </li>
            <li>
              <Link href="/cart">Wishlist</Link>
            </li>
            <li>
              <Link href="/cart">Checkout</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Quick link</h4>
          <ul>
            <li>
              <Link href="/shop">Register</Link>
            </li>
            <li>
              <Link href="/admin">My Account</Link>
            </li>
            <li>
              <Link href="/cart">Wishlist</Link>
            </li>
            <li>
              <Link href="/cart">Checkout</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Newsletters</h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </Container>

      <Container className="footer-bottom">
        <p>Copyright {new Date().getFullYear()} HasThemes | Built with Furnish style.</p>
      </Container>
    </footer>
  );
}
