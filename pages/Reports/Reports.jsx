import React from 'react';
import { useReward } from '../../context/RewardContext';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { 
  FileText, 
  Download, 
  Printer, 
  FileSpreadsheet, 
  CheckCircle,
  FileCode,
  TrendingUp,
  ShieldAlert,
  Coins
} from 'lucide-react';

export default function Reports() {
  const { dashboardMetrics, addToast, settings } = useReward();

  const handleExport = (format) => {
    addToast(`${format} Report generated and downloaded successfully!`, 'success');
  };

  const handlePrint = () => {
    addToast('Opening system print preview...', 'info');
    window.print();
  };

  const categories = Object.keys(dashboardMetrics.categoryBreakdown);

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

  // Mock historical months statements list
  const historicalStatements = [
    { period: 'May 1, 2026 - May 31, 2026', spend: 5600, points: 13500, status: 'Crossed Threshold' },
    { period: 'Apr 1, 2026 - Apr 30, 2026', spend: 3200, points: 6500, status: 'Normal Tier' },
    { period: 'Mar 1, 2026 - Mar 31, 2026', spend: 4100, points: 9200, status: 'Normal Tier' },
    { period: 'Feb 1, 2026 - Feb 28, 2026', spend: 3400, points: 7100, status: 'Normal Tier' }
  ];

  return (
    <div className="page-container no-print">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Financial Reward Reports</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Generate and export printable reward summaries and analytics ledgers.</p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary" onClick={() => handleExport('Excel')} title="Export Excel Statement" id="btn-export-excel">
            <FileSpreadsheet size={16} color="var(--secondary)" />
            Export Excel
          </button>
          
          <button className="btn btn-secondary" onClick={() => handleExport('PDF')} title="Export PDF Statement" id="btn-export-pdf">
            <FileText size={16} color="var(--danger)" />
            Export PDF
          </button>

          <button className="btn btn-primary" onClick={handlePrint} title="Print Statement" id="btn-print-report">
            <Printer size={16} />
            Print Report
          </button>
        </div>
      </div>

      {/* Main Statement Layout Card */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
          gap: '20px',
          marginBottom: '28px'
        }}
        className="reports-layout-grid"
      >
        
        {/* Account Statement Mock Visualizer */}
        <div 
          className="card" 
          style={{ 
            padding: '30px', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '24px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-md)'
          }}
          id="printable-statement-sheet"
        >
          {/* Statement Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid var(--border-color)', paddingBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--primary)', fontWeight: 700 }}>APEX STATE BANK</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Credit Card Statement & Rewards Account Ledger</p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <div>Billing Month: June 2026</div>
              <div>Generated: {new Date().toLocaleDateString()}</div>
            </div>
          </div>

          {/* Core Analytics Summary Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Monthly Reward Analysis</h4>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Monthly Spend</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{formatCurrency(dashboardMetrics.totalSpend)}</div>
              </div>

              <div style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Reward Points Earned</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--secondary)' }}>{formatPoints(dashboardMetrics.totalPointsEarned)} pts</div>
              </div>
            </div>
          </div>

          {/* Section: Category breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category Spend & Base Points</h4>
            
            <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }} className="table-reports">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                    <th style={{ padding: '10px 14px' }}>Category</th>
                    <th style={{ padding: '10px 14px', textAlign: 'right' }}>Spend</th>
                    <th style={{ padding: '10px 14px', textAlign: 'right' }}>Rate</th>
                    <th style={{ padding: '10px 14px', textAlign: 'right' }}>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map(cat => {
                    const item = dashboardMetrics.categoryBreakdown[cat];
                    return (
                      <tr key={cat} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '10px 14px', fontWeight: 600 }}>{formatLabel(cat)}</td>
                        <td style={{ padding: '10px 14px', textAlign: 'right' }}>{formatCurrency(item.spend)}</td>
                        <td style={{ padding: '10px 14px', textAlign: 'right' }}>{item.rate}x</td>
                        <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 600 }}>{formatPoints(item.totalPoints)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Threshold Achievement & Cap */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Threshold & Cap Audit</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Monthly Acceleration Spend Threshold</span>
                <span style={{ fontWeight: 600 }}>{formatCurrency(settings.threshold)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Spend Above Threshold (Eligible)</span>
                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(dashboardMetrics.eligibleSpendAboveThreshold)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Bonus Accelerated Points Earned</span>
                <span style={{ fontWeight: 600, color: 'var(--success)' }}>+{formatPoints(dashboardMetrics.totalBonusPoints)} pts</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Points Cap Ceiling Status</span>
                <span style={{ fontWeight: 600, color: dashboardMetrics.capReached ? 'var(--danger)' : 'var(--text-primary)' }}>
                  {dashboardMetrics.capReached ? 'CAPPED' : 'ACTIVE'}
                </span>
              </div>
              {dashboardMetrics.capReached && (
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', color: 'var(--danger)', fontWeight: 600 }}>
                  <span>Points Removed Due to Cap Limit</span>
                  <span>-{formatPoints(dashboardMetrics.pointsRemovedDueToCap)} pts</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Previous months list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Statement Audit overview indicators */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Statement Review Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(34,197,94,0.1)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Coins size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Points Earning Efficiency</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Average {((dashboardMetrics.totalPointsEarned / (dashboardMetrics.totalSpend || 1))).toFixed(2)} reward points per dollar spent.
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(245,158,11,0.1)', color: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <TrendingUp size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Threshold Target Status</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {dashboardMetrics.thresholdCrossed ? 'Threshold Crossed. Accelerated points enabled.' : `Spend $${(settings.threshold - dashboardMetrics.totalSpend).toLocaleString()} more to activate acceleration.`}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(239,68,68,0.1)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldAlert size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Rewards Limit Audit</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {dashboardMetrics.capReached ? 'Rewards capped this billing period.' : `Remaining point capacity allowed: ${formatPoints(dashboardMetrics.remainingRewardPointsAllowed)}.`}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Historical statements archives */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Historical Statements Archive</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {historicalStatements.map(stmt => (
                <div 
                  key={stmt.period} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stmt.period}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Spend: {formatCurrency(stmt.spend)} | Points: {formatPoints(stmt.points)}
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => addToast(`Statement for ${stmt.period.split(' - ')[0]} download initialized.`, 'success')}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--primary)',
                      padding: '8px',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title="Download Statement"
                  >
                    <Download size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      {/* Styles details for tables */}
      <style>{`
        .table-reports th, .table-reports td {
          padding: 8px 12px;
          border-bottom: 1px solid var(--border-color);
        }
        @media print {
          body * {
            visibility: hidden;
            background: #ffffff !important;
            color: #000000 !important;
          }
          #printable-statement-sheet, #printable-statement-sheet * {
            visibility: visible;
          }
          #printable-statement-sheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
