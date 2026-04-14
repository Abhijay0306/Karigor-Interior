import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo" style={{ marginBottom: "24px" }}>
            <Image 
              src="/logo-white.svg" 
              alt="Karigor Interior" 
              width={160} 
              height={44} 
              className="footer-logo-img"
            />
          </div>
          <p className="footer-brand-desc">A global luxury interior design studio founded to redefine the boundaries of craft, vision and spatial excellence.</p>
          <div className="footer-social">
            <Link href="#" className="social-link">Instagram</Link>
            <Link href="#" className="social-link">LinkedIn</Link>
            <Link href="#" className="social-link">Pinterest</Link>
          </div>
        </div>
        <div>
          <p className="footer-col-title">Studio</p>
          <ul className="footer-links">
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Our Philosophy</Link></li>
            <li><Link href="#">The Team</Link></li>
            <li><Link href="#">Careers</Link></li>
            <li><Link href="#">Press</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Work</p>
          <ul className="footer-links">
            <li><Link href="/projects">All Projects</Link></li>
            <li><Link href="#">Residential</Link></li>
            <li><Link href="#">Commercial</Link></li>
            <li><Link href="#">Hospitality</Link></li>
            <li><Link href="#">Developments</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Contact</p>
          <ul className="footer-links">
            <li><Link href="/contact">Make an Enquiry</Link></li>
            <li><Link href="/contact">Kolkata Studio</Link></li>
            <li><Link href="/contact">Singapore Office</Link></li>
            <li><Link href="/blogs">Journal</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© 2025 Karigor Interior. All rights reserved.</p>
        <div className="footer-bottom-links">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Use</Link>
          <Link href="#">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
