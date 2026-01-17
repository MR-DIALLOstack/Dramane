import { useState } from 'react';
import {
  MdPeople,
  MdPersonAdd,
  MdSearch,
  MdEdit,
  MdDelete,
  MdVisibility,
  MdSchool,
  MdSupervisorAccount,
  MdCheckCircle,
  MdCancel,
  MdClose,
} from 'react-icons/md';
import './UserManagement.css';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  type: 'student' | 'instructor';
  status: 'active' | 'inactive';
  joinedDate: string;
  coursesCompleted?: number;
  coursesTeaching?: number;
}

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'student' | 'instructor'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'student' as 'student' | 'instructor',
    status: 'active' as 'active' | 'inactive',
  });

  // Données mockées
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'Jean Dupont',
      email: 'jean.dupont@email.com',
      phone: '+33 6 12 34 56 78',
      type: 'student',
      status: 'active',
      joinedDate: '2024-01-15',
      coursesCompleted: 12,
    },
    {
      id: 2,
      name: 'Marie Martin',
      email: 'marie.martin@email.com',
      phone: '+33 6 98 76 54 32',
      type: 'instructor',
      status: 'active',
      joinedDate: '2023-06-20',
      coursesTeaching: 25,
    },
    {
      id: 3,
      name: 'Pierre Dubois',
      email: 'pierre.dubois@email.com',
      phone: '+33 6 11 22 33 44',
      type: 'student',
      status: 'active',
      joinedDate: '2024-02-10',
      coursesCompleted: 8,
    },
    {
      id: 4,
      name: 'Sophie Bernard',
      email: 'sophie.bernard@email.com',
      phone: '+33 6 55 66 77 88',
      type: 'instructor',
      status: 'active',
      joinedDate: '2023-09-05',
      coursesTeaching: 18,
    },
    {
      id: 5,
      name: 'Luc Petit',
      email: 'luc.petit@email.com',
      phone: '+33 6 44 33 22 11',
      type: 'student',
      status: 'inactive',
      joinedDate: '2023-12-01',
      coursesCompleted: 5,
    },
  ]);

  // Filtrer les utilisateurs
  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || user.type === filterType;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Statistiques
  const stats = {
    total: users.length,
    students: users.filter(u => u.type === 'student').length,
    instructors: users.filter(u => u.type === 'instructor').length,
    active: users.filter(u => u.status === 'active').length,
  };

  // Ouvrir la modal pour ajouter un utilisateur
  const handleAddUser = () => {
    setSelectedUser(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      type: 'student',
      status: 'active',
    });
    setShowModal(true);
  };

  // Ouvrir la modal pour modifier un utilisateur
  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      type: user.type,
      status: user.status,
    });
    setShowModal(true);
  };

  // Sauvegarder l'utilisateur
  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser) {
      // Modifier
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...formData } : u));
    } else {
      // Ajouter
      const newUser: User = {
        id: Math.max(...users.map(u => u.id)) + 1,
        ...formData,
        joinedDate: new Date().toISOString().split('T')[0],
        ...(formData.type === 'student' ? { coursesCompleted: 0 } : { coursesTeaching: 0 }),
      };
      setUsers([...users, newUser]);
    }
    setShowModal(false);
  };

  // Supprimer un utilisateur
  const handleDeleteUser = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="user-management">
      {/* Header */}
      <div className="page-header">
        <div className="header-left">
          <h1>Gestion des Utilisateurs</h1>
          <p>Gérer les étudiants, instructeurs et leurs permissions</p>
        </div>
        <button className="btn-primary" onClick={handleAddUser}>
          <MdPersonAdd /> Nouvel Utilisateur
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#3b82f6' }}>
            <MdPeople />
          </div>
          <div className="stat-content">
            <h3>{stats.total}</h3>
            <p>Total Utilisateurs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#10b981' }}>
            <MdSchool />
          </div>
          <div className="stat-content">
            <h3>{stats.students}</h3>
            <p>Étudiants</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f59e0b' }}>
            <MdSupervisorAccount />
          </div>
          <div className="stat-content">
            <h3>{stats.instructors}</h3>
            <p>Instructeurs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#8b5cf6' }}>
            <MdCheckCircle />
          </div>
          <div className="stat-content">
            <h3>{stats.active}</h3>
            <p>Actifs</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <MdSearch />
          <input
            type="text"
            placeholder="Rechercher par nom ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value as any)}>
          <option value="all">Tous les types</option>
          <option value="student">Étudiants</option>
          <option value="instructor">Instructeurs</option>
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as any)}>
          <option value="all">Tous les statuts</option>
          <option value="active">Actifs</option>
          <option value="inactive">Inactifs</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Type</th>
              <th>Statut</th>
              <th>Date d'inscription</th>
              <th>Activité</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td className="user-name">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <span className={`badge badge-${user.type}`}>
                    {user.type === 'student' ? 'Étudiant' : 'Instructeur'}
                  </span>
                </td>
                <td>
                  <span className={`badge badge-${user.status}`}>
                    {user.status === 'active' ? 'Actif' : 'Inactif'}
                  </span>
                </td>
                <td>{new Date(user.joinedDate).toLocaleDateString('fr-FR')}</td>
                <td>
                  {user.type === 'student'
                    ? `${user.coursesCompleted} cours complétés`
                    : `${user.coursesTeaching} cours enseignés`}
                </td>
                <td className="actions">
                  <button className="btn-icon" title="Voir">
                    <MdVisibility />
                  </button>
                  <button className="btn-icon" title="Modifier" onClick={() => handleEditUser(user)}>
                    <MdEdit />
                  </button>
                  <button className="btn-icon btn-danger" title="Supprimer" onClick={() => handleDeleteUser(user.id)}>
                    <MdDelete />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <div className="no-data">
            <MdPeople />
            <p>Aucun utilisateur trouvé</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedUser ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}</h2>
              <button className="btn-close" onClick={() => setShowModal(false)}>
                <MdClose />
              </button>
            </div>
            <form onSubmit={handleSaveUser}>
              <div className="form-group">
                <label>Nom complet *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Téléphone *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  >
                    <option value="student">Étudiant</option>
                    <option value="instructor">Instructeur</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Statut *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  >
                    <option value="active">Actif</option>
                    <option value="inactive">Inactif</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn-primary">
                  {selectedUser ? 'Enregistrer' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
