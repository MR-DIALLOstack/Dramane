import { NavLink } from 'react-router-dom';
import {
  MdDashboard,
  MdSchool,
  MdAssignment,
  MdPeople,
  MdPerson,
  MdClose,
  MdChevronLeft,
  MdChevronRight,
} from 'react-icons/md';
import logo from '../../assets/images/logomonitor.jpeg';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

const Sidebar = ({ isOpen, isCollapsed, onClose, onToggleCollapse }: SidebarProps) => {
  const menuItems = [
    { path: '/dashboard', icon: MdDashboard, label: 'Dashboard' },
    { path: '/course-management', icon: MdSchool, label: 'Course Management' },
    { path: '/exam-management', icon: MdAssignment, label: 'Exam Management' },
    { path: '/user-management', icon: MdPeople, label: 'User Management' },
    { path: '/admin-profile', icon: MdPerson, label: 'Admin Profile' },
  ];

  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''} ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src={logo} alt="MONITOR Logo" className="logo-image" />
            {!isCollapsed && (
              <div className="logo-text">
                <h2>MONITOR</h2>
                <p>École de Conduite</p>
              </div>
            )}
          </div>
          <button className="sidebar-close" onClick={onClose}>
            <MdClose />
          </button>
        </div>

        <nav className="sidebar-nav">
          {!isCollapsed && <p className="nav-label">Navigation</p>}
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                  onClick={onClose}
                  title={isCollapsed ? item.label : ''}
                >
                  <item.icon className="nav-icon" />
                  {!isCollapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Toggle collapse button - visible uniquement sur desktop */}
        <button className="sidebar-toggle" onClick={onToggleCollapse}>
          {isCollapsed ? <MdChevronRight /> : <MdChevronLeft />}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
