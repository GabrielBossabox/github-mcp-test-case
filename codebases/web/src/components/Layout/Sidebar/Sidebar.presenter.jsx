import { Link, useLocation } from 'react-router-dom'
import styles from './Sidebar.module.css'

/**
 * Sidebar Presenter Component
 *
 * Pure presentational component for lateral navigation sidebar.
 * Displays navigation links with icons, visual states (hover, focus, active),
 * and full WCAG AA accessibility compliance.
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Mobile menu open state
 * @param {Function} props.onClose - Callback to close mobile menu
 * @param {boolean} props.isMobile - Whether viewport is mobile (<768px)
 * @returns {JSX.Element} Sidebar navigation component
 */
export default function SidebarPresenter({ isOpen, onClose, isMobile }) {
  const location = useLocation()

  const menuLinks = [
    {
      path: '/',
      label: 'Início',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
        </svg>
      ),
      testId: 'sidebar-link-home'
    },
    {
      path: '/historico',
      label: 'Histórico',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
            clipRule="evenodd"
          />
        </svg>
      ),
      testId: 'sidebar-link-history'
    }
  ]

  const handleLinkClick = () => {
    if (isMobile && onClose) {
      onClose()
    }
  }

  const sidebarClasses = `${styles.sidebar} ${
    isMobile && isOpen ? styles.open : ''
  } ${isMobile ? styles.mobile : styles.desktop}`

  return (
    <>
      {isMobile && isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
          data-testid="sidebar-overlay"
          aria-hidden="true"
        />
      )}

      <aside
        className={sidebarClasses}
        data-testid="sidebar"
        style={{
          display:
            isMobile && !isOpen ? 'none' : 'flex'
        }}
      >
        <nav aria-label="Menu lateral de navegação principal">
          <ul className={styles.menuList}>
            {menuLinks.map((link) => {
              const isActive = location.pathname === link.path
              const linkClasses = `${styles.menuLink} ${
                isActive ? styles.active : ''
              }`

              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={linkClasses}
                    onClick={handleLinkClick}
                    data-testid={link.testId}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className={styles.icon}>{link.icon}</span>
                    <span className={styles.label}>{link.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}
