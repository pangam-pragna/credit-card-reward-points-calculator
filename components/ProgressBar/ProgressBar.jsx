import React from 'react';
import { formatCurrency } from '../../utils/rewardRules';
import { Zap } from 'lucide-react';

export default function ProgressBar({ currentSpend, thresholdLimit, eligibleSpendAboveThreshold, bonusPoints }) {
  const percentage = Math.min((currentSpend / thresholdLimit) * 100, 100);
  const isCrossed = currentSpend >= thresholdLimit;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <Zap size={18} color={isCrossed ? 'var(--warning)' : 'var(--text-secondary)'} />
            Accelerated Rewards Progress
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Earning rates increase by +2 pts/$ on spend above {formatCurrency(thresholdLimit)}.
          </p>
        </div>
        
        {isCrossed ? (
          <span 
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '4px 10px',
              backgroundColor: 'rgba(245, 158, 11, 0.15)',
              color: 'var(--warning)',
              borderRadius: '20px',
              border: '1px solid rgba(245, 158, 11, 0.2)'
            }}
          >
            Accelerated Active
          </span>
        ) : (
          <span 
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '4px 10px',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-secondary)',
              borderRadius: '20px',
              border: '1px solid var(--border-color)'
            }}
          >
            Normal Earning Rate
          </span>
        )}
      </div>

      {/* Progress Track */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div 
          style={{
            height: '14px',
            backgroundColor: 'var(--bg-primary)',
            borderRadius: '10px',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
            width: '100%',
            position: 'relative'
          }}
        >
          <div 
            style={{
              width: `${percentage}%`,
              height: '100%',
              background: isCrossed 
                ? 'linear-gradient(90deg, var(--primary) 0%, var(--warning) 100%)' 
                : 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)',
              borderRadius: '10px',
              transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            id="bar-threshold-progress"
          />
        </div>

        {/* Track Label Bounds */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          <span>$0 Spent</span>
          <span>{formatCurrency(currentSpend)} / {formatCurrency(thresholdLimit)}</span>
          <span>{formatCurrency(thresholdLimit)} Threshold</span>
        </div>
      </div>

      {/* Results Detail Row */}
      {isCrossed && (
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '12px',
            backgroundColor: 'rgba(37,99,235,0.03)',
            border: '1px dashed rgba(var(--primary-rgb), 0.2)',
            padding: '12px',
            borderRadius: '8px',
            marginTop: '8px'
          }}
          className="accelerated-stats-grid"
        >
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>
              Eligible Bonus Spend
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)' }}>
              {formatCurrency(eligibleSpendAboveThreshold)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>
              Bonus Multiplier Rate
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              +2.0 pts/$
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>
              Accelerated Reward points
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--success)' }}>
              +{bonusPoints} pts
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
