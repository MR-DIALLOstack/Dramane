import { useNavigate } from 'react-router-dom';
import {
  MdPeople,
  MdSchool,
  MdCheckCircle,
  MdSchedule,
  MdArrowForward,
} from 'react-icons/md';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const statsData = [
    {
      title: 'Total des Utilisateurs',
      value: '1245',
      subtitle: '8% de plus que le mois dernier',
      icon: MdPeople,
      color: '#fbbf24',
      link: '/user-management',
    },
    {
      title: 'Cours Actifs',
      value: '45',
      subtitle: '5 nouveaux cours ajoutés cette semaine',
      icon: MdSchool,
      color: '#f59e0b',
      link: '/course-management',
    },
    {
      title: 'Examens Terminés',
      value: '890',
      subtitle: 'Taux de réussite moyen: 82%',
      icon: MdCheckCircle,
      color: '#fcd34d',
      link: '/exam-management',
    },
    {
      title: 'Examens En Attente',
      value: '12',
      subtitle: 'Nécessite une révision urgente',
      icon: MdSchedule,
      color: '#f59e0b',
      link: '/exam-management',
    },
  ];

  const handleCardClick = (link: string) => {
    navigate(link);
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's an overview of your driving school management system.</p>
      </div>

      {/* Stats Cards - Version cliquable */}
      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="stats-card clickable"
            onClick={() => handleCardClick(stat.link)}
          >
            <div className="stats-card-content">
              <div className="stats-info">
                <h3 className="stats-title">{stat.title}</h3>
                <p className="stats-value">{stat.value}</p>
                <p className="stats-subtitle">{stat.subtitle}</p>
              </div>
              <div className="stats-icon" style={{ backgroundColor: stat.color }}>
                <stat.icon />
              </div>
            </div>
            <div className="stats-card-footer">
              <span>Voir plus</span>
              <MdArrowForward />
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginTop: '20px' }}>
        <p>Les autres sections seront ajoutées progressivement...</p>
      </div>
    </div>
  );
};

export default Dashboard;
