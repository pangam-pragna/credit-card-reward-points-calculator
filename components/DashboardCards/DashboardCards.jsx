import React, { useState, useEffect } from 'react';
import { useReward } from '../../context/RewardContext';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { 
  DollarSign, 
  Award, 
  TrendingUp, 
  ShieldAlert, 
  Percent, 
  Zap, 
  FileText 
} from 'lucide-react';

export default function DashboardCards() {
  const { dashboardMetrics, settings } = useReward();
  
  const cards = [
    {
      title: 'Total Monthly Spend',
      value: formatCurrency(dashboardMetrics.totalSpend),
      numericValue: dashboardMetrics.totalSpend,
      icon: <DollarSign size={22} />,
      color: 'var(--primary)',
      trend: { text: '+14.2% vs last month', type: 'up' },
      tooltip: 'Combined spend across all transaction categories this month.'
    },
    {
      title: 'Reward Points Earned',
      value: formatPoints(dashboardMetrics.totalPointsEarned),
      numericValue: dashboardMetrics.totalPointsEarned,
      icon: <Award size={22} />,
      color: 'var(--secondary)',
      trend: { text: '1.8x average points', type: 'up' },
      tooltip: 'Calculated reward points accumulated this month (after cap application).'
    },
    {
      title: 'Accelerated Points',
      value: formatPoints(dashboardMetrics.totalBonusPoints),
      numericValue: dashboardMetrics.totalBonusPoints,
      icon: <Zap size={22} />,
      color: '#8b5cf6', // Violet accent
      trend: dashboardMetrics.thresholdCrossed ? { text: 'Active (Spend > $5K)', type: 'up' } : { text: 'Inactive', type: 'down' },
      tooltip: 'Extra points earned for spend above the monthly threshold (+2 pts per $1).'
    },
    {
      title: 'Threshold Status',
      value: dashboardMetrics.thresholdCrossed ? 'Threshold Met' : `${formatCurrency(settings.threshold - dashboardMetrics.totalSpend)} Left`,
      numericValue: dashboardMetrics.totalSpend,
      icon: <TrendingUp size={22} />,
      color: 'var(--warning)',
      trend: dashboardMetrics.thresholdCrossed ? { text: 'Earning Accelerated', type: 'up' } : { text: 'Normal Earning', type: 'normal' },
      tooltip: 'Status of your progress toward crossing the $5,000 threshold for accelerated points.'
    },
    {
      title: 'Remaining Cap',
      value: dashboardMetrics.capReached ? 'Cap Reached' : formatPoints(dashboardMetrics.remainingRewardPointsAllowed),
      numericValue: dashboardMetrics.remainingRewardPointsAllowed,
      icon: <ShieldAlert size={22} />,
      color: dashboardMetrics.capReached ? 'var(--danger)' : '#06b6d4', // Cyan accent
      trend: dashboardMetrics.capReached ? { text: 'Capping Active', type: 'down' } : { text: `${Math.round((dashboardMetrics.totalPointsEarned / settings.cap) * 100)}% Used`, type: 'normal' },
      tooltip: `Monthly reward earning ceiling is ${formatPoints(settings.cap)} points.`
    },
    {
      title: 'Current Reward Tier',
      value: dashboardMetrics.tier,
      numericValue: dashboardMetrics.tier,
      icon: <Percent size={22} />,
      color: '#ec4899', // Pink accent
      trend: { text: `${dashboardMetrics.tier} Benefits Active`, type: 'up' },
      tooltip: 'Earning tier calculated based on total spend.'
    },
    {
      title: 'Total Transactions',
      value: dashboardMetrics.totalTransactions,
      numericValue: dashboardMetrics.totalTransactions,
      icon: <FileText size={22} />,
      color: '#6b7280', // Grey accent
      trend: { text: '+8 txn since last week', type: 'up' },
      tooltip: 'Number of transactions in the current billing cycle.'
    }
  ];

  return (
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '28px'
      }}
      id="dashboard-cards-grid"
    >
      {cards.map((card, index) => (
        <DashboardCard key={index} {...card} />
      ))}
    </div>
  );
}

function DashboardCard({ title, value, numericValue, icon, color, trend, tooltip }) {
  const [animatedVal, setAnimatedVal] = useState('');
  
  // Animation counting / loading effect simulation
  useEffect(() => {
    setAnimatedVal(value);
  }, [value]);

  const getTrendBadgeStyle = (type) => {
    switch (type) {
      case 'up':
        return {
          backgroundColor: 'rgba(34, 197, 94, 0.12)',
          color: 'var(--success)'
        };
      case 'down':
        return {
          backgroundColor: 'rgba(239, 68, 68, 0.12)',
          color: 'var(--danger)'
        };
      case 'normal':
      default:
        return {
          backgroundColor: 'rgba(37, 99, 235, 0.1)',
          color: 'var(--primary)'
        };
    }
  };

  return (
    <div className="card tooltip-container" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <span className="tooltip-text">{tooltip}</span>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span 
          style={{ 
            fontSize: '0.85rem', 
            fontWeight: 600, 
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.3px'
          }}
        >
          {title}
        </span>
        <div 
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: `${color}15`,
            color: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {icon}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
          {animatedVal}
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
          <span 
            style={{ 
              padding: '2px 8px', 
              borderRadius: '12px',
              ...getTrendBadgeStyle(trend.type)
            }}
          >
            {trend.text}
          </span>
        </div>
      </div>
    </div>
  );
}
