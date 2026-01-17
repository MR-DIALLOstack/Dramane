import './SystemStatus.css';

interface StatusItem {
  label: string;
  value: string;
  status?: 'operational' | 'connected';
}

interface SystemStatusProps {
  items: StatusItem[];
}

const SystemStatus = ({ items }: SystemStatusProps) => {
  return (
    <div className="system-status">
      <h3 className="system-status-title">Platform Status</h3>
      <div className="status-items">
        {items.map((item, index) => (
          <div key={index} className="status-item">
            <span className="status-label">{item.label}</span>
            <div className="status-value-wrapper">
              {item.status && (
                <span className={`status-indicator status-${item.status}`} />
              )}
              <span className="status-value">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemStatus;
