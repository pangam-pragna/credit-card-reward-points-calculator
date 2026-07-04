import React from 'react';
import { useReward } from '../../context/RewardContext';
import { 
  Bell, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  Info,
  Calendar
} from 'lucide-react';

export default function Notifications() {
  const { toasts, removeToast } = useReward();

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={18} color="var(--secondary)" />;
      case 'warning':
        return <AlertTriangle size={18} color="var(--warning)" />;
      case 'danger':
        return <AlertCircle size={18} color="var(--danger)" />;
      case 'info':
      default:
        return <Info size={18} color="var(--primary)" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'success': return 'rgba(34, 197, 94, 0.05)';
      case 'warning': return 'rgba(245, 158, 11, 0.05)';
      case 'danger': return 'rgba(239, 68, 68, 0.05)';
      case 'info':
      default: return 'rgba(37, 99, 235, 0.05)';
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'success': return 'rgba(34, 197, 94, 0.15)';
      case 'warning': return 'rgba(245, 158, 11, 0.15)';
      case 'danger': return 'rgba(239, 68, 68, 0.15)';
      case 'info':
      default: return 'rgba(37, 99, 235, 0.15)';
    }
  };

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>System Notification Center</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Activity alerts, limits warning indicators, and account updates audit log.</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={18} color="var(--text-secondary)" />
            Recent Activity Log
          </h3>
          
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {toasts.length} logs cached
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} id="notification-logs-list">
          {toasts.length === 0 ? (
            <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <Bell size={36} style={{ opacity: 0.3 }} />
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>Log Clean</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  No recent alert triggers recorded. Perform calculations or add transactions to populate logs.
                </p>
              </div>
            </div>
          ) : (
            toasts.map(toast => (
              <div 
                key={toast.id}
                style={{
                  padding: '14px 16px',
                  borderRadius: '8px',
                  backgroundColor: getBgColor(toast.type),
                  border: `1px solid ${getBorderColor(toast.type)}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {getIcon(toast.type)}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {toast.message}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                      <Calendar size={10} />
                      Just now
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => removeToast(toast.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    padding: '4px'
                  }}
                  title="Remove log entry"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
