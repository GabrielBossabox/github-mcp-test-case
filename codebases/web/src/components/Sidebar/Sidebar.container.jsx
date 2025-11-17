/**
 * @file Sidebar Container Component
 * @description Container layer for Sidebar (controlled component pattern)
 * Part of US-001 (Sidebar Navigation) - TASK-001-FE to TASK-005-FE
 *
 * NOTE: Following "Lifting State Up" decision (tasks.md line 550-551)
 * State is managed in Layout component and passed down as props
 *
 * Container responsibilities:
 * - Receive controlled state via props (isOpen, isMobile)
 * - Receive handlers via props (onToggle, onClose)
 * - Pass data to Presenter component
 * - No internal state management (controlled by parent)
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Sidebar open/close state (from Layout)
 * @param {boolean} props.isMobile - Mobile viewport detection (from Layout)
 * @param {Function} props.onToggle - Toggle sidebar callback (from Layout)
 * @param {Function} props.onClose - Close sidebar callback (from Layout)
 * @returns {JSX.Element} Sidebar presenter with managed props
 */

import SidebarPresenter from './Sidebar.presenter'

export default function SidebarContainer({ isOpen, isMobile, onToggle, onClose }) {
  return (
    <SidebarPresenter
      isOpen={isOpen}
      isMobile={isMobile}
      onToggle={onToggle}
      onClose={onClose}
    />
  )
}
