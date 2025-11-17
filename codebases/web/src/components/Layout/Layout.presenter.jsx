import { Outlet } from 'react-router-dom'
import SidebarPresenter from './Sidebar/Sidebar.presenter'
import styles from './Layout.module.css'

/**
 * Layout Presenter Component
 *
 * Pure presentational component for main application layout.
 * Renders sidebar navigation and main content area using CSS Grid.
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isSidebarOpen - Mobile sidebar open state
 * @param {boolean} props.isMobile - Whether viewport is mobile
 * @param {Function} props.toggleSidebar - Handler to toggle sidebar
 * @param {Function} props.closeSidebar - Handler to close sidebar
 * @returns {JSX.Element} Layout with sidebar and content
 */
export default function LayoutPresenter({
  isSidebarOpen,
  isMobile,
  toggleSidebar,
  closeSidebar
}) {
  return (
    <div className={styles.layout}>
      {isMobile && (
        <header className={styles.mobileHeader}>
          <button
            className={styles.hamburger}
            onClick={toggleSidebar}
            aria-label="Abrir menu de navegação"
            aria-expanded={isSidebarOpen}
            data-testid="hamburger-menu"
          >
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </button>

          <div className={styles.logo}>🔗 Encurtador</div>
        </header>
      )}

      <SidebarPresenter
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        isMobile={isMobile}
      />

      <main className={isMobile ? styles.mainMobile : styles.mainDesktop}>
        <div className={styles.mainContainer}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
