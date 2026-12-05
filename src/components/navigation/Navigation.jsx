import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { business } from '../../config/business'
import { navigationContent } from './content/navigationContent'
import './styles/navigation.css'

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="site-navigation">
      <div className="site-navigation__inner">
        <Link
          to="/"
          className="site-navigation__brand"
          aria-label={`${business.name} — ${navigationContent.accessibility.homeLink}`}
          onClick={closeMenu}
        >
          {business.wordmark}
          <span className="site-navigation__brand-mark">®</span>
        </Link>

        <button
          type="button"
          className={`site-navigation__toggle${isMenuOpen ? ' is-open' : ''}`}
          aria-label={
            isMenuOpen
              ? navigationContent.accessibility.closeMenu
              : navigationContent.accessibility.openMenu
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`site-navigation__menu${isMenuOpen ? ' is-open' : ''}`}
          aria-label={navigationContent.accessibility.primaryNavigation}
        >
          <ul className="site-navigation__list">
            {navigationContent.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `site-navigation__link${isActive ? ' is-active' : ''}`
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}

            <li className="site-navigation__mobile-action">
              <Link
                to={navigationContent.projectAction.to}
                className="site-navigation__action"
                onClick={closeMenu}
              >
                {navigationContent.projectAction.label}
              </Link>
            </li>
          </ul>
        </nav>

        <Link
          to={navigationContent.projectAction.to}
          className="site-navigation__action site-navigation__desktop-action"
        >
          {navigationContent.projectAction.label}
        </Link>
      </div>
    </header>
  )
}

export default Navigation
