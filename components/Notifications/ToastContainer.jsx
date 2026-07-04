import React, { useEffect } from 'react';
import { useReward } from '../../context/RewardContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useReward();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" id="toast-tray">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    // Start progress bar animation
    const progress = document.getElementById(`progress-${toast.id}`);
    if (progress) {
      progress.style.transition = 'width 4s linear';
      // Force repaint
      progress.offsetHeight;
      progress.style.width = '100%';
    }
  }, [toast.id]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle2 size={20} color="var(--secondary)" />;
      case 'warning':
        return <AlertTriangle size={20} color="var(--warning)" />;
      case 'danger':
        return <AlertCircle size={20} color="var(--danger)" />;
      case 'info':
      default:
        return <Info size={20} color="var(--primary)" />;
    }
  };

  const getBorderColor = () => {
    switch (toast.type) {
      case 'success':
        return 'rgba(16, 185, 129, 0.3)';
      case 'warning':
        return 'rgba(245, 158, 11, 0.3)';
      case 'danger':
        return 'rgba(239, 68, 68, 0.3)';
      case 'info':
      default:
        return 'rgba(37, 99, 235, 0.3)';
    }
  };

  return (
    <div 
      className="toast" 
      style={{ borderLeft: `4px solid ${getBorderColor()}` }}
      role="alert"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {getIcon()}
      </div>
      <div style={{ flexGrow: 1, fontSize: '0.875rem', fontWeight: 500, paddingRight: '8px' }}>
        {toast.message}
      </div>
      <button 
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '2px',
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center'
        }}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
      <div 
        id={`progress-${toast.id}`} 
        className="toast-progress" 
        style={{
          backgroundColor: toast.type === 'success' ? 'var(--secondary)' : 
                           toast.type === 'warning' ? 'var(--warning)' : 
                           toast.type === 'danger' ? 'var(--danger)' : 'var(--primary)'
        }}
      />
    </div>
  );
}
