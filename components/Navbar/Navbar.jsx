import React, { useState } from 'react';
import { useReward } from '../../context/RewardContext';
import { 
  Sun, 
  Moon, 
  Search, 
  Bell, 
  User, 
  LogOut, 
  Sliders,
  CheckCircle,
  Building,
  Menu
} from 'lucide-react';

export default function Navbar() {
  const { 
    theme, 
    toggleTheme, 
    activePage, 
    sidebarCollapsed, 
    setSidebarCollapsed,
    toasts,
    dashboardMetrics
  } = useReward();

  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [role, setRole] = useState('Customer'); // Roles: Customer, Relationship Manager
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Simply toast the search query to show it's mock-functional
    if (searchQuery.trim()) {
      alert(`Search trigger for: "${searchQuery}"`);
      setSearchQuery('');
    }
  };

  return (
    <header
      style={{
        height: 'var(--navbar-height)',
        backgroundColor: 'var(--bg-sidebar)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 90,
        boxShadow: 'var(--shadow-sm)',
        transition: 'var(--transition)'
      }}
      id="dashboard-navbar"
    >
      {/* Title & Sidebar Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={toggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            padding: '8px',
            borderRadius: '6px',
            display: 'none', // Shown on mobile
            alignItems: 'center',
            justifyContent: 'center'
          }}
          className="mobile-menu-btn"
          id="btn-mobile-menu"
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span 
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.8px'
            }}
          >
            Apex State Bank
          </span>
          <h1 
            style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.2'
            }}
          >
            {activePage}
          </h1>
        </div>
      </div>

      {/* Center Search Bar */}
      <form 
        onSubmit={handleSearchSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '30px',
          padding: '4px 14px',
          maxWidth: '380px',
          width: '100%',
          margin: '0 20px',
          transition: 'var(--transition-fast)'
        }}
        className="navbar-search"
      >
        <Search size={16} color="var(--text-secondary)" style={{ marginRight: '8px' }} />
        <input 
          type="text" 
          placeholder="Search transactions, reward rules, FAQs..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            border: 'none',
            background: 'none',
            color: 'var(--text-primary)',
            outline: 'none',
            fontSize: '0.85rem',
            width: '100%',
            fontFamily: 'var(--font-sans)'
          }}
          id="input-navbar-search"
        />
      </form>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        
        {/* Role Badge indicator */}
        <div 
          style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            padding: '4px 10px',
            borderRadius: '20px',
            backgroundColor: role === 'Customer' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(37, 99, 235, 0.12)',
            color: role === 'Customer' ? 'var(--secondary)' : 'var(--primary)',
            border: `1px solid ${role === 'Customer' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(37, 99, 235, 0.2)'}`,
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}
          title="Switch view profile inside user profile dropdown"
        >
          <Building size={12} />
          {role}
        </div>

        {/* Dark/Light mode toggle */}
        <button
          onClick={toggleTheme}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            transition: 'var(--transition-fast)'
          }}
          id="btn-theme-toggle"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notifications Icon Tray */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowNotificationsDropdown(!showNotificationsDropdown);
              setShowProfileDropdown(false);
            }}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              position: 'relative',
              transition: 'var(--transition-fast)'
            }}
            id="btn-notifications-tray"
            title="Notifications"
          >
            <Bell size={18} />
            {toasts.length > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--danger)',
                  border: '2px solid var(--bg-sidebar)'
                }}
              />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotificationsDropdown && (
            <div
              style={{
                position: 'absolute',
                top: '50px',
                right: 0,
                width: '320px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                boxShadow: 'var(--shadow-lg)',
                padding: '16px',
                zIndex: 110,
                animation: 'fadeIn 0.2s ease-out'
              }}
              id="notifications-dropdown-menu"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Recent Notifications</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', cursor: 'pointer' }} onClick={() => alert('All cleared!')}>Clear</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '240px', overflowY: 'auto' }}>
                {toasts.length === 0 ? (
                  <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    No new notifications.
                  </div>
                ) : (
                  toasts.map(toast => (
                    <div key={toast.id} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '0.8rem', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.02)' }}>
                      <CheckCircle size={14} color="var(--secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: 'var(--text-primary)' }}>{toast.message}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowNotificationsDropdown(false);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 12px 4px 6px',
              borderRadius: '24px',
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              height: '40px',
              transition: 'var(--transition-fast)'
            }}
            id="btn-user-profile"
          >
            <div 
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              {role === 'Customer' ? 'JD' : 'RM'}
            </div>
            {!sidebarCollapsed && (
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {role === 'Customer' ? 'John Doe' : 'RM Sarah'}
              </span>
            )}
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileDropdown && (
            <div
              style={{
                position: 'absolute',
                top: '50px',
                right: 0,
                width: '220px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                boxShadow: 'var(--shadow-lg)',
                padding: '12px',
                zIndex: 110,
                animation: 'fadeIn 0.2s ease-out'
              }}
              id="profile-dropdown-menu"
            >
              <div style={{ padding: '6px 8px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                  {role === 'Customer' ? 'John Doe' : 'Sarah Jenkins'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {role === 'Customer' ? 'Apex Rewards Member' : 'Senior Relations Advisor'}
                </div>
              </div>
              
              <button 
                onClick={() => {
                  const nextRole = role === 'Customer' ? 'Relationship Manager' : 'Customer';
                  setRole(nextRole);
                  setShowProfileDropdown(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  color: 'var(--text-primary)',
                  textAlign: 'left',
                  transition: 'background-color 0.2s'
                }}
                className="dropdown-item"
              >
                <Sliders size={14} />
                Switch to {role === 'Customer' ? 'RM View' : 'Customer View'}
              </button>

              <button 
                onClick={() => {
                  alert('Logging out simulation');
                  setShowProfileDropdown(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  color: 'var(--danger)',
                  textAlign: 'left',
                  transition: 'background-color 0.2s'
                }}
                className="dropdown-item"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Small CSS additions for navbar items hover inside javascript */}
      <style>{`
        .dropdown-item:hover {
          background-color: rgba(var(--primary-rgb), 0.05) !important;
        }
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex !important;
          }
          .navbar-search {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
