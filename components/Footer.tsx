import Link from "@/components/Link";
import LogoMark, { Wordmark } from "./LogoMark";
import NewsletterForm from "./NewsletterForm";
import SocialLinks from "./SocialLinks";
import Translate from "./Translate";
import { EMAIL, EIN, FOOTER_LINE } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <NewsletterForm />
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand">
              <LogoMark size={38} />
              <Wordmark light />
            </div>
            <p className="footer-tagline">No woman has to walk alone.</p>
            <p className="footer-origin">{FOOTER_LINE}</p>
          </div>

          <div>
            <h2 className="footer-h">Explore</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/team">Our team</Link></li>
              <li><Link href="/team#board">Board of directors</Link></li>
              <li><Link href="/programs">Programs</Link></li>
              <li><Link href="/impact">Impact</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-h">Get involved</h2>
            <ul>
              <li><Link href="/programs#upcoming">Attend an event</Link></li>
              <li><Link href="/get-involved#volunteer">Volunteer</Link></li>
              <li><Link href="/get-involved#partner">Partner with us</Link></li>
              <li><Link href="/get-involved#give">Donate</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-h">Say hello</h2>
            <ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href="https://www.instagram.com/philia.inc/" rel="noopener">@philia.inc</a></li>
            </ul>
            <SocialLinks />
            <Link href="/get-involved#give" className="btn btn-light btn-sm footer-donate">
              Donate
            </Link>
          </div>
          <Translate variant="footer" />
        </div>
        <div className="footer-bottom">
          <span>© 2026 Philia Inc.</span>
          <span>A 501(c)(3) nonprofit. EIN {EIN}.</span>
        </div>
      </div>
    </footer>
  );
}
