import React from 'react';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';

export default function RewardTable({ result }) {
  if (!result) return null;

  const categories = Object.keys(result.categoryBreakdown);

  // Capitalize labels helper
  const formatLabel = (str) => {
    if (str === 'fuel') return 'Fuel';
    if (str === 'groceries') return 'Groceries';
    if (str === 'dining') return 'Dining';
    if (str === 'shopping') return 'Shopping';
    if (str === 'travel') return 'Travel';
    if (str === 'entertainment') return 'Entertainment';
    return 'Others / General';
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>Reward Points Breakdown</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Detailed category point earnings, including base calculations and proportional bonus allocations.
        </p>
      </div>

      <div className="table-responsive">
        <table className="table" id="tbl-reward-breakdown">
          <thead>
            <tr>
              <th>Category</th>
              <th style={{ textAlign: 'right' }}>Spend</th>
              <th style={{ textAlign: 'right' }}>Earning Rate</th>
              <th style={{ textAlign: 'right' }}>Base Points</th>
              <th style={{ textAlign: 'right' }}>Bonus Points</th>
              <th style={{ textAlign: 'right' }}>Total Points</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((catKey) => {
              const item = result.categoryBreakdown[catKey];
              if (item.spend === 0 && item.basePoints === 0 && item.bonusPoints === 0) {
                // To keep it clean, show all or hide? Showing all makes it easy to visualize rules.
                // Let's show all so they see the configurable base rates.
              }
              return (
                <tr key={catKey}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {formatLabel(catKey)}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 500 }}>
                    {formatCurrency(item.spend)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span 
                      style={{
                        padding: '2px 8px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)'
                      }}
                    >
                      {item.rate}x
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', color: 'var(--text-primary)' }}>
                    {formatPoints(item.basePoints)}
                  </td>
                  <td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: 500 }}>
                    {item.bonusPoints > 0 ? `+${formatPoints(item.bonusPoints)}` : '0'}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {formatPoints(item.totalPoints)}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr style={{ borderTop: '2px solid var(--border-color)', backgroundColor: 'rgba(var(--primary-rgb), 0.02)' }}>
              <td style={{ fontWeight: 700, color: 'var(--text-primary)', padding: '16px 20px' }}>Total Summary</td>
              <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)', padding: '16px 20px' }}>
                {formatCurrency(result.totalSpend)}
              </td>
              <td style={{ padding: '16px 20px' }}></td>
              <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-secondary)', padding: '16px 20px' }}>
                {formatPoints(result.totalBasePoints)}
              </td>
              <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--primary)', padding: '16px 20px' }}>
                {result.totalBonusPoints > 0 ? `+${formatPoints(result.totalBonusPoints)}` : '0'}
              </td>
              <td style={{ textAlign: 'right', fontWeight: 800, color: 'var(--secondary)', padding: '16px 20px', fontSize: '1rem' }}>
                {formatPoints(result.rawTotalPoints)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
