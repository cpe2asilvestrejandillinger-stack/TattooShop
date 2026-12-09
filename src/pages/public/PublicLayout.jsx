import './HomePage.css'
import artistImage from '../../assets/artist.jpg'
import instagramLogo from '../../assets/iglogo.jpg'
import facebookLogo from '../../assets/fblogo.jpg'
import tiktokLogo from '../../assets/tiktoklogo.jpg'
import { Phone } from 'lucide-react'

export default function PublicLayout({ children, footerId = 'contact', footerClassName = '' }) {
  return (
    <>
      {children}
      <footer id={footerId} className={`home-page__footer${footerClassName ? ` ${footerClassName}` : ''}`}>
        <div className="home-page__footer-container">
          <div className="home-page__footer-brand">
            <div className="home-page__footer-logo">
              <img src={artistImage} alt="AirWizard Tattoo logo" className="home-page__brand-image" />
            </div>
            <span className="home-page__footer-brand-name">AirWizard Tattoo</span>
          </div>
          <div className="home-page__footer-social-links">
            <a href="https://www.instagram.com/yajsilver?stkn=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="home-page__footer-social-link">
              <img src={instagramLogo} alt="" aria-hidden="true" className="home-page__social-icon" />
              <span>Instagram</span>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61570740783075" target="_blank" rel="noreferrer" className="home-page__footer-social-link">
              <img src={facebookLogo} alt="" aria-hidden="true" className="home-page__social-icon" />
              <span>Facebook</span>
            </a>
            <a href="https://www.tiktok.com/@jay_tattoo69?is_from_webapp=1&amp;sender_device=pc" target="_blank" rel="noreferrer" className="home-page__footer-social-link">
              <img src={tiktokLogo} alt="" aria-hidden="true" className="home-page__social-icon" />
              <span>TikTok</span>
            </a>
            <a href="tel:+639068216233" className="home-page__footer-social-link">
              <Phone size={16} aria-hidden="true" />
              <span>0906 821 6233</span>
            </a>
          </div>
          <p className="home-page__copyright">&copy; 2026 AirWizard Tattoo. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
