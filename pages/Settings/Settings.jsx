import React, { useState } from 'react';
import { useReward } from '../../context/RewardContext';
import { DEFAULT_SETTINGS, DEFAULT_RATES } from '../../utils/rewardRules';
import { 
  Sliders, 
  RotateCcw, 
  Save, 
  Trash2, 
  SlidersHorizontal,
  Key,
  ShieldCheck,
  Percent
} from 'lucide-react';

export default function Settings() {
  const { settings, setSettings, addToast, resetAllData } = useReward();

  // Local state for settings form
  const [localSettings, setLocalSettings] = useState(() => JSON.parse(JSON.stringify(settings)));

  const handleRateChange = (category, value) => {
    const rate = parseFloat(value);
    setLocalSettings(prev => ({
      ...prev,
      categoryRates: {
        ...prev.categoryRates,
        [category]: isNaN(rate) ? '' : rate
      }
    }));
  };

  const handleLimitChange = (field, value) => {
    const val = parseFloat(value);
    setLocalSettings(prev => ({
      ...prev,
      [field]: isNaN(val) ? '' : val
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation checks
    if (localSettings.threshold === '' || localSettings.threshold < 0) {
      addToast('Spend threshold must be a positive number.', 'danger');
      return;
    }
    if (localSettings.cap === '' || localSettings.cap < 0) {
      addToast('Monthly points cap must be a positive number.', 'danger');
      return;
    }
    if (localSettings.bonusRate === '' || localSettings.bonusRate < 0) {
      addToast('Accelerated bonus points rate must be positive.', 'danger');
      return;
    }

    // Check all categories rates
    let hasInvalidRate = false;
    Object.keys(localSettings.categoryRates).forEach(cat => {
      const rate = localSettings.categoryRates[cat];
      if (rate === '' || rate < 0) {
        hasInvalidRate = true;
      }
    });

    if (hasInvalidRate) {
      addToast('Category earning rates must be positive numbers.', 'danger');
      return;
    }

    setSettings(localSettings);
    addToast('Reward calculation rules updated successfully!', 'success');
  };

  const handleResetToDefault = () => {
    if (window.confirm('Reset all rates and limits to original bank defaults?')) {
      setLocalSettings(DEFAULT_SETTINGS);
      setSettings(DEFAULT_SETTINGS);
      addToast('Rules reset to bank defaults.', 'info');
    }
  };

  const handleMasterWipe = () => {
    if (window.confirm('WARNING: This will reset all settings AND delete your entire transaction history. Proceed?')) {
      resetAllData();
      setLocalSettings(DEFAULT_SETTINGS);
    }
  };

  const categories = [
    { key: 'travel', label: 'Travel Services' },
    { key: 'dining', label: 'Dining Out' },
    { key: 'groceries', label: 'Groceries' },
    { key: 'entertainment', label: 'Entertainment' },
    { key: 'shopping', label: 'Shopping' },
    { key: 'fuel', label: 'Fuel' },
    { key: 'others', label: 'Others / General' }
  ];

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>System Settings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Tune reward tiers, multiplier parameters, limits, and cap structures (Relationship Manager overrides).
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '24px'
          }}
          className="settings-grid"
        >
          
          {/* Card: Earning Multipliers */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Percent size={18} color="var(--primary)" />
              Base Multiplier Rates (Points/$)
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {categories.map(c => (
                <div 
                  key={c.key} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '8px 12px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    borderRadius: '8px'
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{c.label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <input 
                      type="number"
                      step="0.1"
                      min="0"
                      className="form-input"
                      value={localSettings.categoryRates[c.key]}
                      onChange={(e) => handleRateChange(c.key, e.target.value)}
                      style={{ width: '80px', padding: '6px 10px', textAlign: 'right', fontWeight: 600 }}
                      required
                      id={`setting-rate-${c.key}`}
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>x</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card: Limits & Thresholds */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Threshold & Cap Limits */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={18} color="var(--secondary)" />
                Thresholds & Earning Limits
              </h3>

              <div className="form-group" style={{ marginBottom: '10px' }}>
                <label className="form-label">Acceleration Spend Threshold ($)</label>
                <input 
                  type="number"
                  min="0"
                  step="100"
                  className="form-input"
                  value={localSettings.threshold}
                  onChange={(e) => handleLimitChange('threshold', e.target.value)}
                  style={{ fontWeight: 600 }}
                  required
                  id="setting-threshold-limit"
                />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>
                  Total monthly spend needed to trigger +2.0 pts/$ bonus accelerator.
                </span>
              </div>

              <div className="form-group" style={{ marginBottom: '10px' }}>
                <label className="form-label">Monthly Point Earning Cap</label>
                <input 
                  type="number"
                  min="0"
                  step="500"
                  className="form-input"
                  value={localSettings.cap}
                  onChange={(e) => handleLimitChange('cap', e.target.value)}
                  style={{ fontWeight: 600 }}
                  required
                  id="setting-cap-limit"
                />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>
                  Maximum limit of points accumulated per month.
                </span>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Accelerated Bonus Point Rate (Bonus pts/$)</label>
                <input 
                  type="number"
                  min="0"
                  step="0.5"
                  className="form-input"
                  value={localSettings.bonusRate}
                  onChange={(e) => handleLimitChange('bonusRate', e.target.value)}
                  style={{ fontWeight: 600 }}
                  required
                  id="setting-bonus-rate"
                />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>
                  Points per dollar added on top of base rates for spend above the threshold.
                </span>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid rgba(239,68,68,0.2)' }}>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--danger)', fontWeight: 600 }}>System Overrides</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={handleResetToDefault}
                  style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--primary)' }}
                >
                  <RotateCcw size={16} />
                  Reset Calculations to Bank Defaults
                </button>

                <button 
                  type="button" 
                  className="btn btn-danger" 
                  onClick={handleMasterWipe}
                  style={{ width: '100%', justifyContent: 'flex-start', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid var(--danger)', color: 'var(--danger)' }}
                >
                  <Trash2 size={16} />
                  Master Clear Account Data & Ledger
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Submit Actions Form Bar */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '12px',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px',
            marginTop: '10px'
          }}
        >
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ padding: '12px 24px', boxShadow: '0 4px 10px rgba(var(--primary-rgb), 0.25)' }}
            id="btn-save-settings"
          >
            <Save size={18} />
            Apply Settings Changes
          </button>
        </div>

      </form>
    </div>
  );
}
