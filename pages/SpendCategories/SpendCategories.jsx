import React from 'react';
import { useReward } from '../../context/RewardContext';
import Charts from '../../components/Charts/Charts';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { PieChart, TrendingUp, Info } from 'lucide-react';

export default function SpendCategories() {
  const { dashboardMetrics, settings } = useReward();

  const categories = Object.keys(dashboardMetrics.categoryBreakdown);
  
  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'travel': return '#3b82f6';
      case 'dining': return '#ec4899';
      case 'groceries': return '#10b981';
      case 'entertainment': return '#8b5cf6';
      case 'shopping': return '#06b6d4';
      case 'fuel': return '#f59e0b';
      case 'others':
      default: return '#6b7280';
    }
  };

  const capitalize = (str) => {
    if (str === 'others') return 'Others / General';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Spend Category Insights</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Detailed analysis of spending habits and reward category metrics.</p>
      </div>

      {/* Charts Row */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
          gap: '20px',
          marginBottom: '28px'
        }}
      >
        <Charts type="spend-bar" />
        <Charts type="points-stacked" />
      </div>

      {/* Grid of Categories Stats Details */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <PieChart size={18} color="var(--primary)" />
          Category Allocation Summary
        </h3>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px'
          }}
          className="category-cards-grid"
        >
          {categories.map(cat => {
            const item = dashboardMetrics.categoryBreakdown[cat];
            const percent = dashboardMetrics.totalSpend > 0 
              ? Math.round((item.spend / dashboardMetrics.totalSpend) * 100) 
              : 0;

            return (
              <div 
                key={cat}
                style={{
                  padding: '16px',
                  border: `1px solid var(--border-color)`,
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: getCategoryColor(cat) }} />
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{capitalize(cat)}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
                    {percent}% of spend
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <div>
                    <div style={{ color: 'var(--text-secondary)' }}>Spend Amount</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{formatCurrency(item.spend)}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-secondary)' }}>Points Earned</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)' }}>{formatPoints(item.totalPoints)} pts</div>
                  </div>
                </div>

                {/* Earning Tip */}
                <div 
                  style={{ 
                    padding: '8px', 
                    backgroundColor: 'var(--bg-card)', 
                    borderRadius: '6px', 
                    fontSize: '0.72rem', 
                    color: 'var(--text-secondary)',
                    borderLeft: `3px solid ${getCategoryColor(cat)}`,
                    display: 'flex',
                    gap: '4px',
                    alignItems: 'flex-start'
                  }}
                >
                  <Info size={12} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--text-secondary)' }} />
                  <span>Base rate is {settings.categoryRates[cat]}x points/$. Earning is {item.totalPoints > 0 ? 'active' : 'idle'}.</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
