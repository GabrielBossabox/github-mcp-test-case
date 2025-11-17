import { useState, useEffect } from 'react'
import LayoutPresenter from './Layout.presenter'

/**
 * Layout Container Component
 *
 * Manages sidebar state (open/closed, mobile/desktop) and breakpoint detection.
 * Follows Container/Presenter pattern - handles all side effects and state management.
 *
 * @returns {JSX.Element} Layout presenter with injected state and handlers
 */
export default function LayoutContainer() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  /**
   * Detects viewport breakpoint and updates mobile state
   */
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')

    const handleBreakpointChange = (e) => {
      setIsMobile(e.matches)
      if (!e.matches) {
        setIsSidebarOpen(false)
      }
    }

    setIsMobile(mediaQuery.matches)

    mediaQuery.addEventListener('change', handleBreakpointChange)

    return () => {
      mediaQuery.removeEventListener('change', handleBreakpointChange)
    }
  }, [])

  /**
   * Handles ESC key to close mobile menu
   */
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMobile && isSidebarOpen) {
        setIsSidebarOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMobile, isSidebarOpen])

  /**
   * Toggles sidebar open/closed state (mobile only)
   */
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev)
  }

  /**
   * Closes sidebar (mobile only)
   */
  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <LayoutPresenter
      isSidebarOpen={isSidebarOpen}
      isMobile={isMobile}
      toggleSidebar={toggleSidebar}
      closeSidebar={closeSidebar}
    />
  )
}
