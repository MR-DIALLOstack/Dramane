import { IconType } from 'react-icons';
import './StatsCard.css';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: IconType;
  iconBgColor: string;
}

const StatsCard = ({ title, value, subtitle, icon: Icon, iconBgColor }: StatsCardProps) => {
  return (
    <div className="stats-card">
      <div className="stats-card-content">
        <div className="stats-info">
          <h3 className="stats-title">{title}</h3>
          <p className="stats-value">{value}</p>
          <p className="stats-subtitle">{subtitle}</p>
        </div>
        <div className="stats-icon" style={{ backgroundColor: iconBgColor }}>
          <Icon />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
