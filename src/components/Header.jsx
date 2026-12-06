import { useState } from 'react'
import Container from './Container'
import logo from '../assets/hero-travel-logo.svg'

const menuItems = ['Home', 'Packages', 'Testimonial', 'Blog', 'Contact']

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <Container>
        <div className="header-inner">
         <a href="#" className="logo">
  <img src={logo} alt="Hero Travel" />
  <span className="logo-text">Hero <span>Travel</span></span>
</a>
          {/* Hamburger icon (shudhu mobile e) */}
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>

          <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
            {menuItems.map((item, index) => (
              <a
                key={item}
                href={'#' + item.toLowerCase()}
                className={index === 0 ? 'nav-link active' : 'nav-link'}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  )
}

export default Header