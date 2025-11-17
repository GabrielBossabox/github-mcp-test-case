/**
 * @file Layout Component
 * @description Main layout with Sidebar integration (US-001 TASK-011, TASK-012, TASK-013)
 * Following "Lifting State Up" pattern: manages Sidebar state and passes to Sidebar via props
 */

import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import SidebarContainer from '../Sidebar'
import styles from './Layout.module.css'

/**
 * Debounce utility function
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(this, args), delay)
  }
}

export default function Layout() {
  // TASK-011-FE: Sidebar state management (Lifting State Up from Sidebar to Layout)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  // TASK-012-FE: Sidebar handlers
  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  // TASK-011-FE: Resize listener with debounce (moved from SidebarContainer)
  useEffect(() => {
    const handleResize = debounce(() => {
      const newIsMobile = window.innerWidth < 768
      setIsMobile(newIsMobile)

      // Close sidebar when transitioning from mobile to desktop
      if (!newIsMobile && sidebarOpen) {
        closeSidebar()
      }
    }, 150)

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [sidebarOpen])

  // TASK-011-FE: ESC key listener (moved from SidebarContainer)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && sidebarOpen) {
        closeSidebar()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [sidebarOpen])

  return (
    <div className={styles.layout}>
      {/* TASK-011-FE: Sidebar Integration */}
      <SidebarContainer
        isOpen={sidebarOpen}
        isMobile={isMobile}
        onToggle={toggleSidebar}
        onClose={closeSidebar}
      />

      <div className={styles.layoutContent}>
        <header className={styles.header}>
          <div className={styles.headerContainer}>
            {/* TASK-012-FE: Hamburguer button (mobile only) */}
            {isMobile && (
              <button
                className={styles.menuButton}
                onClick={toggleSidebar}
                aria-label="Abrir menu"
                aria-expanded={sidebarOpen}
                data-testid="menu-toggle"
              >
                <div className={styles.menuIcon}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </button>
            )}

            <div className={styles.logo}>🔗 Encurtador de URL</div>
          </div>
        </header>

        {/* TASK-013-FE: Main with adjusted margin */}
        <main className={styles.main}>
          <div className={styles.mainContainer}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
