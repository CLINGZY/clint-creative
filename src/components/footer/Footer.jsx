import { Link } from 'react-router-dom'
import { business } from '../../config/business'
import { navigationContent } from '../navigation/content/navigationContent'
import { footerContent } from './content/footerContent'
import './styles/footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__identity">
          <Link to="/" className="site-footer__brand">{business.wordmark}</Link>
          <p className="site-footer__industry">{business.industry}</p>
          <p className="site-footer__introduction">{footerContent.introduction}</p>
        </div>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">{footerContent.navigationHeading}</h2>
          <nav aria-label={footerContent.accessibility.footerNavigation}>
            <ul className="site-footer__links">
              {navigationContent.items.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
              <li><Link to="/investment">Investment</Link></li>
              <li><Link to="/exhibition">Exhibition</Link></li>
              <li><Link to="/favourites">Saved work</Link></li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">{footerContent.connectHeading}</h2>
          <div className="site-footer__contact" aria-label={footerContent.accessibility.contactLinks}>
            <a href={`https://wa.me/${business.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">{footerContent.whatsappLabel}</a>
            <a href={`tel:+${business.contact.whatsapp}`}>{footerContent.callLabel}</a>
          </div>
          <p className="site-footer__phone">{business.contact.phone}</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© {currentYear} {business.name}. {footerContent.copyrightPrefix}</p>
      </div>
    </footer>
  )
}

export default Footer
