import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdMenu,
  MdNotifications,
  MdPerson,
  MdSettings,
  MdLogout,
  MdCheckCircle,
  MdInfo,
  MdWarning,
} from 'react-icons/md';
import './Header.css';

interface HeaderProps {
  onMenuClick: () => void;
  sidebarCollapsed: boolean;
}

interface Notification {
  id: number;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const Header = ({ onMenuClick, sidebarCollapsed }: HeaderProps) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'success',
      title: 'Nouvel étudiant inscrit',
      message: 'Alice Martin s\'est inscrite au cours Code de la Route',
      time: 'Il y a 5 min',
      read: false,
    },
    {
      id: 2,
      type: 'info',
      title: 'Examen programmé',
      message: 'L\'examen final est prévu pour le 15 Mars',
      time: 'Il y a 1h',
      read: false,
    },
    {
      id: 3,
      type: 'warning',
      title: 'Documents à vérifier',
      message: '3 documents en attente de validation',
      time: 'Il y a 2h',
      read: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Fermer les dropdowns si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    setShowProfileMenu(false);
  };

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
    setShowNotifications(false);
  };

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <MdCheckCircle className="notification-icon success" />;
      case 'info':
        return <MdInfo className="notification-icon info" />;
      case 'warning':
        return <MdWarning className="notification-icon warning" />;
      default:
        return <MdInfo className="notification-icon" />;
    }
  };

  const handleProfileNavigation = () => {
    navigate('/admin-profile');
    setShowProfileMenu(false);
  };

  const handleLogout = () => {
    // Logique de déconnexion
    if (window.confirm('Voulez-vous vraiment vous déconnecter ?')) {
      // Supprimer les données d'authentification
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('rememberMe');

      // Rediriger vers la page de connexion
      navigate('/login');
    }
    setShowProfileMenu(false);
  };

  return (
    <header className={`header ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <button className="menu-button" onClick={onMenuClick}>
        <MdMenu />
      </button>

      <div className="header-right">
        {/* Notifications */}
        <div className="notification-container" ref={notificationRef}>
          <button
            className="notification-button"
            onClick={handleNotificationClick}
          >
            <MdNotifications />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    className="mark-all-read"
                    onClick={handleMarkAllAsRead}
                  >
                    Tout marquer comme lu
                  </button>
                )}
              </div>

              <div className="notification-list">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item ${
                        notification.read ? 'read' : 'unread'
                      }`}
                      onClick={() => handleMarkAsRead(notification.id)}
                    >
                      {getNotificationIcon(notification.type)}
                      <div className="notification-content">
                        <h4>{notification.title}</h4>
                        <p>{notification.message}</p>
                        <span className="notification-time">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-notifications">
                    <MdNotifications />
                    <p>Aucune notification</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profil Utilisateur */}
        <div className="user-profile-container" ref={profileRef}>
          <div className="user-profile" onClick={handleProfileClick}>
            <div className="user-avatar">A</div>
          </div>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <div className="profile-avatar-large">A</div>
                <div className="profile-details">
                  <h4>Admin MONITOR</h4>
                  <p>admin@monitor.com</p>
                </div>
              </div>

              <div className="profile-divider"></div>

              <div className="profile-menu">
                <button
                  className="profile-menu-item"
                  onClick={handleProfileNavigation}
                >
                  <MdPerson />
                  <span>Mon Profil</span>
                </button>
                <button className="profile-menu-item">
                  <MdSettings />
                  <span>Paramètres</span>
                </button>
                <button
                  className="profile-menu-item logout"
                  onClick={handleLogout}
                >
                  <MdLogout />
                  <span>Déconnexion</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
