import './QuickStats.css';

interface StatItem {
  label: string;
  value: string | number;
}

interface QuickStatsProps {
  items: StatItem[];
}

const QuickStats = ({ items }: QuickStatsProps) => {
  return (
    <div className="quick-stats">
      <h3 className="quick-stats-title">Quick Stats</h3>
      <div className="quick-stats-items">
        {items.map((item, index) => (
          <div key={index} className="quick-stat-item">
            <span className="quick-stat-label">{item.label}</span>
            <span className="quick-stat-value">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickStats;
