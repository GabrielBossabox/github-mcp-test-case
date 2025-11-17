/**
 * @file Sidebar Presenter Component
 * @description Pure UI component for sidebar navigation (no state, no effects)
 * Part of US-001 (Sidebar Navigation) - TASK-001-FE, TASK-006-FE, TASK-007-FE
 *
 * Presenter responsibilities:
 * - Render UI based on props
 * - NavLink integration for active route highlighting
 * - Overlay for mobile
 * - Semantic HTML (nav element with ARIA)
 * - WCAG AA accessibility
 * - Responsive design (mobile-first)
 * - CSS Modules for scoped styles
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Sidebar open/close state
 * @param {boolean} props.isMobile - Mobile viewport detection
 * @param {Function} props.onToggle - Toggle sidebar callback
 * @param {Function} props.onClose - Close sidebar callback
 * @returns {JSX.Element} Sidebar navigation UI
 */

import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

export default function SidebarPresenter({ isOpen, isMobile, onClose }) {
  // Determine sidebar className based on state
  const sidebarClassName = `${styles.sidebar} ${isOpen && isMobile ? styles.open : ''}`

  return (
    <>
      {/* TASK-007-FE: Mobile overlay */}
      {isMobile && isOpen && (
        <div
          className={styles.overlay}
          data-testid="sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* TASK-006-FE: Sidebar with NavLinks */}
      <nav
        className={sidebarClassName}
        data-testid="sidebar-presenter"
        role="navigation"
        aria-label="Menu principal"
      >
        <div className={styles.content}>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? styles.linkActive : styles.link)}
            aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
            data-testid="sidebar-link-home"
            onClick={() => isMobile && onClose()}
          >
            <span className={styles.icon} aria-hidden="true">
              🏠
            </span>
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/historico"
            className={({ isActive }) => (isActive ? styles.linkActive : styles.link)}
            aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
            data-testid="sidebar-link-history"
            onClick={() => isMobile && onClose()}
          >
            <span className={styles.icon} aria-hidden="true">
              📋
            </span>
            <span>Histórico</span>
          </NavLink>
        </div>
      </nav>
    </>
  )
}
