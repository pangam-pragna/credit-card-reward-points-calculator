import React from 'react';
import { useReward } from '../../context/RewardContext';
import { 
  LayoutDashboard, 
  Calculator, 
  History, 
  PieChart, 
  Coins, 
  FileBarChart, 
  BookOpen, 
  Bell, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  CreditCard
} from 'lucide-react';

export default function Sidebar() {
  const { 
    activePage, 
    setActivePage, 
    sidebarCollapsed, 
    setSidebarCollapsed,
    theme
  } = useReward();

  const navigationItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Reward Calculator', icon: Calculator },
    { name: 'Monthly Transactions', icon: History },
    { name: 'Spend Categories', icon: PieChart },
    { name: 'Reward Summary', icon: Coins },
    { name: 'Reports', icon: FileBarChart },
    { name: 'Reward Rules', icon: BookOpen },
    { name: 'Notifications', icon: Bell },
    { name: 'Settings', icon: Settings }
  ];

  return (
    <aside 
      style={{
        width: sidebarCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-color)',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        transition: 'var(--transition)',
        boxShadow: 'var(--shadow-sm)'
      }}
      id="dashboard-sidebar"
    >
      {/* Brand Logo Header */}
      <div 
        style={{
          height: 'var(--navbar-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'space-between',
          padding: '0 20px',
          borderBottom: '1px solid var(--border-color)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div 
            style={{
              width: '38px',
              height: '38px',
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)',
              transition: 'var(--transition)'
            }}
          >
            <CreditCard size={20} />
          </div>
          {!sidebarCollapsed && (
            <span 
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--primary)',
                letterSpacing: '-0.3px',
                whiteSpace: 'nowrap'
              }}
            >
              ApexRewards
            </span>
          )}
        </div>
        
        {!sidebarCollapsed && (
          <button 
            onClick={() => setSidebarCollapsed(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              padding: '6px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            id="btn-collapse-sidebar"
            title="Collapse Sidebar"
          >
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {/* Nav List */}
      <nav 
        style={{
          flexGrow: 1,
          padding: '20px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          overflowY: 'auto'
        }}
      >
        {navigationItems.map(item => {
          const Icon = item.icon;
          const isActive = activePage === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                gap: '14px',
                padding: '12px 14px',
                borderRadius: '8px',
                border: 'none',
                background: isActive ? 'linear-gradient(135deg, var(--primary) 0%, rgba(37,99,235,0.85) 100%)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                fontFamily: 'var(--font-sans)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                transition: 'var(--transition-fast)',
                boxShadow: isActive ? '0 4px 12px rgba(37, 99, 235, 0.25)' : 'none'
              }}
              title={sidebarCollapsed ? item.name : undefined}
            >
              <Icon size={18} style={{ flexShrink: 0 }} />
              {!sidebarCollapsed && <span>{item.name}</span>}
            </button>
          );
        })}
      </nav>

      {/* Collapsed Expand Trigger Footer */}
      {sidebarCollapsed && (
        <div 
          style={{
            padding: '15px',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'center'
          }}
        >
          <button 
            onClick={() => setSidebarCollapsed(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              padding: '8px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            id="btn-expand-sidebar"
            title="Expand Sidebar"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </aside>
  );
}
