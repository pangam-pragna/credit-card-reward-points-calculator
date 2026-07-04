import React from 'react';
import { useReward } from '../../context/RewardContext';
import RewardCalculator from '../../components/RewardCalculator/RewardCalculator';
import RewardTable from '../../components/RewardTable/RewardTable';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';

export default function Calculator() {
  const { calculatorResult, settings } = useReward();

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Interactive Reward Calculator</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Simulate transactions to understand how points accumulate, threshold bonuses activate, and limits apply.
        </p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '24px',
          alignItems: 'flex-start'
        }}
        className="calculator-layout-grid"
      >
        {/* Left Side: Inputs */}
        <RewardCalculator />

        {/* Right Side: Live Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} id="calculator-results-column">
          {calculatorResult ? (
            <>
              {/* Spend Summary KPI Card */}
              <div 
                className="card" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '16px',
                  background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(37,99,235,0.02) 100%)' 
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Spend Summary Results</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Aggregated simulation results</p>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                      Simulated Spend
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {formatCurrency(calculatorResult.totalSpend)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                      Points Earned
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--secondary)' }}>
                      {formatPoints(calculatorResult.totalPointsEarned)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                      Threshold Met
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: calculatorResult.thresholdCrossed ? 'var(--warning)' : 'var(--text-secondary)', marginTop: '4px' }}>
                      {calculatorResult.thresholdCrossed ? 'Yes' : 'No'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress bar towards threshold */}
              <ProgressBar 
                currentSpend={calculatorResult.totalSpend} 
                thresholdLimit={settings.threshold} 
                eligibleSpendAboveThreshold={calculatorResult.eligibleSpendAboveThreshold}
                bonusPoints={calculatorResult.totalBonusPoints}
              />

              {/* Reward Cap Section Alert */}
              <div 
                className="card" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '12px',
                  border: `1px solid ${calculatorResult.capReached ? 'rgba(239,68,68,0.25)' : 'var(--border-color)'}`,
                  backgroundColor: calculatorResult.capReached ? 'rgba(239,68,68,0.03)' : 'var(--bg-card)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldAlert size={18} color={calculatorResult.capReached ? 'var(--danger)' : 'var(--primary)'} />
                    Reward Earning Limits
                  </h3>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Cap: {formatPoints(settings.cap)} pts
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <div>
                    <div style={{ color: 'var(--text-secondary)' }}>Remaining Earning Cap</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {formatPoints(calculatorResult.remainingRewardPointsAllowed)} pts
                    </div>
                  </div>
                  {calculatorResult.capReached && (
                    <div>
                      <div style={{ color: 'var(--danger)' }}>Points Removed Due to Cap</div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--danger)' }}>
                        -{formatPoints(calculatorResult.pointsRemovedDueToCap)} pts
                      </div>
                    </div>
                  )}
                </div>

                {calculatorResult.capReached && (
                  <div 
                    style={{ 
                      padding: '10px', 
                      backgroundColor: 'rgba(239,68,68,0.08)', 
                      borderRadius: '6px', 
                      color: 'var(--danger)', 
                      fontSize: '0.75rem', 
                      fontWeight: 500,
                      marginTop: '6px'
                    }}
                  >
                    IMPORTANT: The monthly reward ceiling of {formatPoints(settings.cap)} points has been reached. Additional spend will earn cash benefits but no reward points.
                  </div>
                )}
              </div>

              {/* Table Breakdown */}
              <RewardTable result={calculatorResult} />
            </>
          ) : (
            <div 
              style={{
                height: '100%',
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                border: '2px dashed var(--border-color)',
                borderRadius: '12px',
                padding: '40px',
                textAlign: 'center'
              }}
            >
              <Sparkles size={36} color="var(--primary)" style={{ opacity: 0.5, marginBottom: '12px' }} />
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Awaiting Calculations</h4>
              <p style={{ fontSize: '0.8rem' }}>Enter spend values on the left to see point breakdowns, thresholds, and limits.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
