import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useFavoris } from '../hooks/useFavoris'
import styles from './Layout.module.css'

export default function Layout() {
  const location = useLocation()
  const { favoris } = useFavoris()

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/" className={styles.logo}>
            <LogoMark />
            <span className={styles.logoText}>
              <span className={styles.logoMain}>NEXUS</span>
              <span className={styles.logoSub}>Portail du Savoir</span>
            </span>
          </NavLink>

          <nav className={styles.nav}>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Accueil
            </NavLink>
            <NavLink
              to="/explorer"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Explorer
            </NavLink>
            <NavLink
              to="/favoris"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Favoris
              {favoris.length > 0 && (
                <span className={styles.badge}>{favoris.length}</span>
              )}
            </NavLink>
          </nav>
        </div>
        <div className={styles.headerLine} />
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerLine} />
        <div className={styles.footerInner}>
          <span className={styles.footerLogo}>NEXUS</span>
          <span className={styles.footerText}>
            Données issues de{' '}
            <a
              href="https://fr.wikipedia.org"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              Wikipédia
            </a>{' '}
            — Licence Creative Commons
          </span>
        </div>
      </footer>
    </div>
  )
}

function LogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="14" stroke="#c9a84c" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" fill="#c9a84c" />
      <line x1="16" y1="4" x2="16" y2="28" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="4" y1="16" x2="28" y2="16" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.5" />
      <ellipse cx="16" cy="16" rx="9" ry="4.5" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.6" />
      <ellipse cx="16" cy="16" rx="4.5" ry="9" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.6" />
    </svg>
  )
}
