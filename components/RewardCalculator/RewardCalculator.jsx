import React, { useEffect } from 'react';
import { useReward } from '../../context/RewardContext';
import { calculateRewards } from '../../utils/rewardRules';
import { 
  Fuel, 
  ShoppingBasket, 
  Utensils, 
  ShoppingBag, 
  Plane, 
  Film, 
  HelpCircle,
  RotateCcw,
  Sparkles,
  Save,
  Trash2
} from 'lucide-react';

export default function RewardCalculator() {
  const { 
    settings, 
    calculatorSpends, 
    setCalculatorSpends, 
    calculatorResult, 
    setCalculatorResult,
    saveCalculationAsTransaction,
    addToast
  } = useReward();

  // Categories metadata
  const categories = [
    { key: 'travel', label: 'Travel', icon: <Plane size={18} />, color: '#3b82f6', maxRange: 5000 },
    { key: 'dining', label: 'Dining Out', icon: <Utensils size={18} />, color: '#ec4899', maxRange: 2000 },
    { key: 'groceries', label: 'Groceries', icon: <ShoppingBasket size={18} />, color: '#10b981', maxRange: 2000 },
    { key: 'entertainment', label: 'Entertainment', icon: <Film size={18} />, color: '#8b5cf6', maxRange: 1000 },
    { key: 'shopping', label: 'Shopping', icon: <ShoppingBag size={18} />, color: '#06b6d4', maxRange: 3000 },
    { key: 'fuel', label: 'Fuel', icon: <Fuel size={18} />, color: '#f59e0b', maxRange: 5000 },
    { key: 'others', label: 'Others / General', icon: <HelpCircle size={18} />, color: '#6b7280', maxRange: 3000 }
  ];

  // Auto-calculate on input change for real-time live preview feedback
  useEffect(() => {
    const result = calculateRewards(calculatorSpends, settings);
    setCalculatorResult(result);
  }, [calculatorSpends, settings]);

  const handleInputChange = (category, value) => {
    // Basic validation: must be numeric or empty, no negative numbers
    if (value === '') {
      setCalculatorSpends(prev => ({ ...prev, [category]: '' }));
      return;
    }
    
    const floatVal = parseFloat(value);
    if (isNaN(floatVal)) return; // Reject letters
    if (floatVal < 0) {
      addToast('Spend values cannot be negative!', 'danger');
      return;
    }

    setCalculatorSpends(prev => ({ ...prev, [category]: floatVal }));
  };

  const handleCalculate = () => {
    const finalResult = calculateRewards(calculatorSpends, settings);
    setCalculatorResult(finalResult);
    addToast('Reward points calculated successfully!', 'success');
  };

  const handleClear = () => {
    setCalculatorSpends({
      fuel: '',
      groceries: '',
      dining: '',
      shopping: '',
      travel: '',
      entertainment: '',
      others: ''
    });
    addToast('Calculator fields cleared.', 'info');
  };

  const handleReset = () => {
    setCalculatorSpends({
      fuel: 120,
      groceries: 450,
      dining: 280,
      shopping: 350,
      travel: 1200,
      entertainment: 80,
      others: 150
    });
    addToast('Calculator reset to sample spending values.', 'info');
  };

  const handleSave = () => {
    if (!calculatorResult || calculatorResult.totalSpend === 0) {
      addToast('Cannot save calculation with $0 spend.', 'warning');
      return;
    }
    
    saveCalculationAsTransaction(calculatorResult.totalSpend, calculatorResult.totalPointsEarned);
  };

  return (
    <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '4px' }}>Configure Spend Scenario</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Enter monthly category spends or slide the bars to preview reward accrual.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }} id="calculator-inputs-list">
        {categories.map(({ key, label, icon, color, maxRange }) => {
          const rate = settings.categoryRates[key] || 1;
          const currentValue = calculatorSpends[key];
          
          return (
            <div 
              key={key} 
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                padding: '12px',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-primary)',
                transition: 'var(--transition)'
              }}
              className="calc-row"
            >
              {/* Top Row Label + Input */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ color: color, display: 'flex', alignItems: 'center' }}>
                    {icon}
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{label}</span>
                  <span 
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '2px 8px', 
                      backgroundColor: 'rgba(37,99,235,0.08)', 
                      color: 'var(--primary)',
                      borderRadius: '12px',
                      fontWeight: 600
                    }}
                  >
                    {rate}x pts/$
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>$</span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={currentValue}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    style={{
                      width: '100px',
                      padding: '6px 8px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                      textAlign: 'right',
                      fontFamily: 'var(--font-sans)',
                      outline: 'none'
                    }}
                    className="calculator-number-input"
                    id={`input-${key}-spend`}
                  />
                </div>
              </div>

              {/* Bottom Row Slider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <input
                  type="range"
                  min="0"
                  max={maxRange}
                  step="10"
                  value={currentValue || 0}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  style={{
                    flexGrow: 1,
                    accentColor: color,
                    cursor: 'pointer',
                    height: '4px'
                  }}
                  id={`slider-${key}-spend`}
                />
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', minWidth: '40px', textAlign: 'right' }}>
                  Max ${maxRange}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Button Actions */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '12px',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px'
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" onClick={handleClear} title="Clear Inputs">
            <Trash2 size={16} />
            Clear
          </button>
          <button className="btn btn-secondary" onClick={handleReset} title="Load Sample Scenario">
            <RotateCcw size={16} />
            Sample Spends
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-primary" onClick={handleCalculate} id="btn-calc-rewards" title="Submit Calculation">
            <Sparkles size={16} />
            Calculate
          </button>
          <button className="btn btn-success" onClick={handleSave} id="btn-save-calc" title="Commit to History">
            <Save size={16} />
            Save Calculation
          </button>
        </div>
      </div>
    </div>
  );
}
