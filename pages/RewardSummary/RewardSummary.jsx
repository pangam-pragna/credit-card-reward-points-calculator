import React from 'react';
import { useReward } from '../../context/RewardContext';
import Charts from '../../components/Charts/Charts';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { Award, Zap, ShieldAlert, AwardIcon, TrendingUp } from 'lucide-react';

export default function RewardSummary() {
  const { dashboardMetrics, settings } = useReward();

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Reward Points Account Summary</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Comprehensive point earning audit, bonus multipliers, and threshold caps.</p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '24px',
          alignItems: 'flex-start'
        }}
        className="summary-layout-grid"
      >
        {/* Left Column: Gauge and Cap Analysis */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Charts type="cap-gauge" />

          {/* Points Cap Details card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={18} color="var(--danger)" />
              Monthly Earning Limit Audit
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', fontWeight: 500 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Maximum Point Cap Allowed</span>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{formatPoints(settings.cap)} pts</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Current Accumulated Points</span>
                <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>{formatPoints(dashboardMetrics.totalPointsEarned)} pts</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Remaining Earning Allowance</span>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{formatPoints(dashboardMetrics.remainingRewardPointsAllowed)} pts</span>
              </div>
              {dashboardMetrics.capReached && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--danger)', fontWeight: 700 }}>
                  <span>Points Discarded due to Cap</span>
                  <span>-{formatPoints(dashboardMetrics.pointsRemovedDueToCap)} pts</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Earnings breakdown & Tier Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Detailed Points Ledger Summary */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Points Accumulation Audit</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Base Earning points</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>{formatPoints(dashboardMetrics.totalBasePoints)}</span>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>From category base multipliers</span>
              </div>

              <div style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Bonus Accelerated Points</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>+{formatPoints(dashboardMetrics.totalBonusPoints)}</span>
                <span style={{ fontSize: '0.68rem', color: dashboardMetrics.thresholdCrossed ? 'var(--warning)' : 'var(--text-secondary)', fontWeight: 600 }}>
                  {dashboardMetrics.thresholdCrossed ? 'Met (> $5K threshold)' : 'Threshold not yet crossed'}
                </span>
              </div>
            </div>

            <div 
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '12px',
                backgroundColor: 'rgba(34,197,94,0.03)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)'
              }}
            >
              <Award size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
              <span>
                Your average point accrual velocity is <strong>{(dashboardMetrics.totalPointsEarned / (dashboardMetrics.totalSpend || 1)).toFixed(2)} pts/$</strong>. Focus spending in Travel or Dining to maximize points velocity.
              </span>
            </div>
          </div>

          {/* Current Tier Perk card */}
          <div 
            className="card" 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '16px',
              background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(37,99,235,0.02) 100%)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Tier Perk Privileges</h3>
              <span 
                style={{ 
                  padding: '4px 12px', 
                  borderRadius: '12px', 
                  backgroundColor: 'var(--primary)', 
                  color: '#ffffff', 
                  fontSize: '0.75rem', 
                  fontWeight: 700 
                }}
              >
                {dashboardMetrics.tier} Tier Active
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <TrendingUp size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong>Accelerated Booster: </strong>
                  {dashboardMetrics.tier === 'Gold' || dashboardMetrics.tier === 'Platinum' 
                    ? 'Qualified for additional +2.0 pts/$ on spend above threshold.' 
                    : 'Increase spend above $5,000 this month to unlock Accelerated Booster.'}
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <AwardIcon size={16} color="var(--secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong>Redemption Options: </strong>
                  Points redeemable at 1 pt = $0.01 for cash credits, gift vouchers, or hotel/airline transfers.
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
