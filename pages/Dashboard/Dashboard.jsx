import React, { useState, useEffect } from 'react';
import { useReward } from '../../context/RewardContext';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import DashboardCards from '../../components/DashboardCards/DashboardCards';
import Charts from '../../components/Charts/Charts';
import { DashboardSkeleton } from '../../components/Common/Skeletons';
import { ArrowRight, History, CreditCard, ChevronRight } from 'lucide-react';

export default function Dashboard() {
  const { transactions, setActivePage } = useReward();
  const [loading, setLoading] = useState(true);

  // Simulate dashboard loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  // Get top 5 recent transactions
  const recentTransactions = transactions.slice(0, 5);

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'travel':
        return 'badge-primary';
      case 'groceries':
        return 'badge-success';
      case 'dining':
        return 'badge-danger';
      case 'shopping':
        return 'badge-primary';
      case 'fuel':
        return 'badge-warning';
      case 'others':
      default:
        return 'badge-secondary';
    }
  };

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  if (loading) {
    return (
      <div className="page-container">
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Account Rewards Summary</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Fetching live credit card statements...</p>
        </div>
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Account Rewards Summary</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real-time analysis of billing cycle spending tier benefits.</p>
        </div>
        
        <button 
          className="btn btn-primary"
          onClick={() => setActivePage('Reward Calculator')}
          style={{ boxShadow: '0 4px 10px rgba(var(--primary-rgb), 0.2)' }}
          id="btn-goto-calculator"
        >
          Open Calculator
          <ArrowRight size={16} />
        </button>
      </div>

      {/* KPI Counters */}
      <DashboardCards />

      {/* Dashboard Charts Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
          gap: '20px',
          marginBottom: '28px'
        }}
        className="dashboard-charts-grid"
      >
        <Charts type="spend-trend" />
        <Charts type="points-pie" />
      </div>

      {/* Bottom Grid: Recent Transactions & Quick Rules Overview */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px'
        }}
        className="dashboard-bottom-grid"
      >
        {/* Recent Transactions List */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <History size={18} color="var(--text-secondary)" />
              Recent Transactions
            </h3>
            <button 
              onClick={() => setActivePage('Monthly Transactions')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '2px'
              }}
            >
              View All
              <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} id="recent-transactions-list">
            {recentTransactions.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                No transaction records.
              </div>
            ) : (
              recentTransactions.map(t => (
                <div 
                  key={t.id} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-primary)',
                    transition: 'var(--transition-fast)'
                  }}
                  className="recent-txn-row"
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div 
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <CreditCard size={16} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t.merchant}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{t.date}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span className={`badge ${getCategoryBadgeClass(t.category)}`} style={{ fontSize: '0.7rem' }}>
                      {capitalize(t.category)}
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {formatCurrency(t.spendAmount)}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--secondary)' }}>
                        +{formatPoints(t.totalPoints)} pts
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Earning Rates Tier Guide */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Tiers & Benefits</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Earn extra point benefits by upgrading your monthly spending levels.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { name: 'Platinum Tier', range: '$8,000+ spend', perk: 'Exclusive cashback & invites', active: transactions.reduce((a,b)=>a+b.spendAmount,0) >= 8000 },
              { name: 'Gold Tier', range: '$5,000 - $7,999 spend', perk: 'Earning acceleration active', active: transactions.reduce((a,b)=>a+b.spendAmount,0) >= 5000 && transactions.reduce((a,b)=>a+b.spendAmount,0) < 8000 },
              { name: 'Silver Tier', range: '$2,500 - $4,999 spend', perk: 'Priority relationship support', active: transactions.reduce((a,b)=>a+b.spendAmount,0) >= 2500 && transactions.reduce((a,b)=>a+b.spendAmount,0) < 5000 },
              { name: 'Bronze Tier', range: '$0 - $2,499 spend', perk: 'Standard reward multiplier rates', active: transactions.reduce((a,b)=>a+b.spendAmount,0) < 2500 }
            ].map(tier => (
              <div 
                key={tier.name}
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: `1px solid ${tier.active ? 'rgba(16,185,129,0.3)' : 'var(--border-color)'}`,
                  backgroundColor: tier.active ? 'rgba(16,185,129,0.03)' : 'var(--bg-primary)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: tier.active ? 'var(--secondary)' : 'var(--text-primary)' }}>
                    {tier.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{tier.perk}</div>
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{tier.range}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
