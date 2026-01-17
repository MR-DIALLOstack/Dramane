import { useNavigate } from 'react-router-dom';
import { IconType } from 'react-icons';
import './QuickActionCard.css';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: IconType;
  iconBgColor: string;
  buttonText: string;
  navigateTo: string;
}

const QuickActionCard = ({
  title,
  description,
  icon: Icon,
  iconBgColor,
  buttonText,
  navigateTo,
}: QuickActionCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(navigateTo);
  };

  return (
    <div className="quick-action-card">
      <div className="quick-action-icon" style={{ backgroundColor: iconBgColor }}>
        <Icon />
      </div>
      <h3 className="quick-action-title">{title}</h3>
      <p className="quick-action-description">{description}</p>
      <button className="quick-action-button" onClick={handleClick}>
        {buttonText}
      </button>
    </div>
  );
};

export default QuickActionCard;
