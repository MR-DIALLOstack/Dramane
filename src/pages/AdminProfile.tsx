import { useState } from 'react';
import {
  MdPerson,
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdEdit,
  MdSave,
  MdCancel,
  MdLock,
  MdNotifications,
  MdCheckCircle,
  MdSchedule,
  MdTrendingUp,
} from 'react-icons/md';
import './AdminProfile.css';

const AdminProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    fullName: 'Admin MONITOR',
    email: 'admin@monitor.com',
    phone: '+237 6 99 99 99 99',
    address: 'Yaoundé, Cameroun',
    role: 'Administrateur Principal',
    joinedDate: '15 Janvier 2024',
  });

  const [editedData, setEditedData] = useState(profileData);

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    systemAlerts: true,
    weeklyReports: true,
  });

  const activityStats = [
    { icon: MdCheckCircle, label: 'Actions Effectuées', value: '1,234', color: '#10b981' },
    { icon: MdSchedule, label: 'Heures Actives', value: '156h', color: '#f59e0b' },
    { icon: MdTrendingUp, label: 'Taux de Réussite', value: '94%', color: '#3b82f6' },
  ];

  const handleEditToggle = () => {
    if (isEditing) {
      setEditedData(profileData);
    }
    setIsEditing(!isEditing);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileData(editedData);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedData({ ...editedData, [field]: value });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to change password
    if (passwordData.newPassword === passwordData.confirmPassword) {
      alert('Mot de passe modifié avec succès!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsChangingPassword(false);
    } else {
      alert('Les mots de passe ne correspondent pas!');
    }
  };

  const handleNotificationChange = (key: string) => {
    setNotifications({ ...notifications, [key]: !notifications[key as keyof typeof notifications] });
  };

  return (
    <div className="admin-profile">
      {/* Header Section */}
      <div className="profile-header">
        <div className="profile-header-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              <MdPerson />
            </div>
            <button className="change-avatar-btn">
              <MdEdit /> Changer la photo
            </button>
          </div>
          <div className="profile-info">
            <h1>{profileData.fullName}</h1>
            <p className="profile-role">{profileData.role}</p>
            <p className="profile-joined">Membre depuis {profileData.joinedDate}</p>
          </div>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="activity-stats-grid">
        {activityStats.map((stat, index) => (
          <div key={index} className="activity-stat-card">
            <div className="activity-stat-icon" style={{ backgroundColor: stat.color }}>
              <stat.icon />
            </div>
            <div className="activity-stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="profile-content-grid">
        {/* Personal Information Section */}
        <div className="profile-section">
          <div className="section-header">
            <h2>Informations Personnelles</h2>
            {!isEditing ? (
              <button className="btn-icon-primary" onClick={handleEditToggle}>
                <MdEdit /> Modifier
              </button>
            ) : (
              <div className="edit-actions">
                <button className="btn-icon-success" onClick={handleSaveProfile}>
                  <MdSave /> Enregistrer
                </button>
                <button className="btn-icon-secondary" onClick={handleEditToggle}>
                  <MdCancel /> Annuler
                </button>
              </div>
            )}
          </div>

          <form className="profile-form">
            <div className="form-group">
              <label>
                <MdPerson /> Nom Complet
              </label>
              <input
                type="text"
                value={isEditing ? editedData.fullName : profileData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>
                <MdEmail /> Email
              </label>
              <input
                type="email"
                value={isEditing ? editedData.email : profileData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>
                <MdPhone /> Téléphone
              </label>
              <input
                type="tel"
                value={isEditing ? editedData.phone : profileData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>
                <MdLocationOn /> Adresse
              </label>
              <input
                type="text"
                value={isEditing ? editedData.address : profileData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </form>
        </div>

        {/* Security Section */}
        <div className="profile-section">
          <div className="section-header">
            <h2>Sécurité</h2>
            {!isChangingPassword && (
              <button className="btn-icon-primary" onClick={() => setIsChangingPassword(true)}>
                <MdLock /> Changer le mot de passe
              </button>
            )}
          </div>

          {isChangingPassword ? (
            <form className="profile-form" onSubmit={handlePasswordChange}>
              <div className="form-group">
                <label>
                  <MdLock /> Mot de passe actuel
                </label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, currentPassword: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <MdLock /> Nouveau mot de passe
                </label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, newPassword: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <MdLock /> Confirmer le mot de passe
                </label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                  }
                  required
                />
              </div>

              <div className="password-actions">
                <button type="submit" className="btn-primary">
                  <MdSave /> Enregistrer le mot de passe
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setIsChangingPassword(false);
                    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                  }}
                >
                  <MdCancel /> Annuler
                </button>
              </div>
            </form>
          ) : (
            <div className="security-info">
              <p>Dernière modification du mot de passe: Il y a 3 mois</p>
              <p className="security-tip">
                💡 Conseil: Changez votre mot de passe régulièrement pour plus de sécurité
              </p>
            </div>
          )}
        </div>

        {/* Notifications Section */}
        <div className="profile-section">
          <div className="section-header">
            <h2>
              <MdNotifications /> Notifications
            </h2>
          </div>

          <div className="notifications-list">
            <div className="notification-item">
              <div className="notification-info">
                <h4>Notifications Email</h4>
                <p>Recevoir les notifications importantes par email</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.emailNotifications}
                  onChange={() => handleNotificationChange('emailNotifications')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <h4>Notifications SMS</h4>
                <p>Recevoir les alertes urgentes par SMS</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.smsNotifications}
                  onChange={() => handleNotificationChange('smsNotifications')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <h4>Alertes Système</h4>
                <p>Recevoir les notifications système importantes</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.systemAlerts}
                  onChange={() => handleNotificationChange('systemAlerts')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div className="notification-info">
                <h4>Rapports Hebdomadaires</h4>
                <p>Recevoir un résumé hebdomadaire des activités</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notifications.weeklyReports}
                  onChange={() => handleNotificationChange('weeklyReports')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
