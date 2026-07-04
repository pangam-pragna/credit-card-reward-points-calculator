import React from 'react';
import { useReward } from './context/RewardContext';
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import ToastContainer from './components/Notifications/ToastContainer';

// Import Pages
import Dashboard from './pages/Dashboard/Dashboard';
import Calculator from './pages/Calculator/Calculator';
import Transactions from './pages/Transactions/Transactions';
import SpendCategories from './pages/SpendCategories/SpendCategories';
import RewardSummary from './pages/RewardSummary/RewardSummary';
import Reports from './pages/Reports/Reports';
import RewardRules from './pages/RewardRules/RewardRules';
import Notifications from './pages/Notifications/Notifications';
import Settings from './pages/Settings/Settings';

export default function App() {
  const { activePage, sidebarCollapsed } = useReward();

  const renderActivePage = () => {
    switch (activePage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Reward Calculator':
        return <Calculator />;
      case 'Monthly Transactions':
        return <Transactions />;
      case 'Spend Categories':
        return <SpendCategories />;
      case 'Reward Summary':
        return <RewardSummary />;
      case 'Reports':
        return <Reports />;
      case 'Reward Rules':
        return <RewardRules />;
      case 'Notifications':
        return <Notifications />;
      case 'Settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      {/* Collapsible Sidebar Left */}
      <Sidebar />

      {/* Main Container Right */}
      <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        
        {/* Top Navbar */}
        <Navbar />

        {/* Dynamic page viewport */}
        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          {renderActivePage()}
        </div>

      </main>

      {/* Global Toast Alert Overlays */}
      <ToastContainer />
    </div>
  );
}
