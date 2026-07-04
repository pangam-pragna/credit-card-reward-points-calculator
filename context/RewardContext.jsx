import React, { createContext, useState, useEffect, useContext } from 'react';
import { calculateRewards, DEFAULT_SETTINGS } from '../utils/rewardRules';
import { INITIAL_TRANSACTIONS } from '../utils/mockData';

const RewardContext = createContext();

export function RewardProvider({ children }) {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('rewards-dashboard-theme');
    return saved || 'light';
  });

  // Navigation State
  const [activePage, setActivePage] = useState('Dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Settings State
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('rewards-dashboard-settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  // Transactions State
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('rewards-dashboard-transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // Calculator State (persistent when switching tabs)
  const [calculatorSpends, setCalculatorSpends] = useState({
    fuel: '',
    groceries: '',
    dining: '',
    shopping: '',
    travel: '',
    entertainment: '',
    others: ''
  });
  
  // Last calculated result in calculator
  const [calculatorResult, setCalculatorResult] = useState(null);

  // Toasts State
  const [toasts, setToasts] = useState([]);

  // Sync theme to body element
  useEffect(() => {
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark-theme');
    } else {
      body.classList.remove('dark-theme');
    }
    localStorage.setItem('rewards-dashboard-theme', theme);
  }, [theme]);

  // Sync settings to localStorage
  useEffect(() => {
    localStorage.setItem('rewards-dashboard-settings', JSON.stringify(settings));
  }, [settings]);

  // Sync transactions to localStorage
  useEffect(() => {
    localStorage.setItem('rewards-dashboard-transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    addToast(`Switched to ${nextTheme === 'light' ? 'Light' : 'Dark'} Mode`, 'info');
  };

  // Add Toast Notification
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Helper: Save calculator results to transactions
  const saveCalculationAsTransaction = (spendAmount, pointsEarned) => {
    const newTxn = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      merchant: 'Calculator Saved Spend',
      category: 'others', // or custom grouping
      spendAmount,
      basePoints: pointsEarned,
      bonusPoints: 0,
      totalPoints: pointsEarned
    };

    setTransactions(prev => [newTxn, ...prev]);
    addToast('Calculation saved successfully to Transaction History!', 'success');
  };

  // Helper: Add custom transaction
  const addTransaction = (txnData) => {
    const calculated = calculateRewards({ [txnData.category]: txnData.spendAmount }, settings);
    const catData = calculated.categoryBreakdown[txnData.category];

    const newTxn = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      date: txnData.date || new Date().toISOString().split('T')[0],
      merchant: txnData.merchant || 'General Store',
      category: txnData.category,
      spendAmount: txnData.spendAmount,
      basePoints: catData.basePoints,
      bonusPoints: 0, // Bonus points are computed on aggregate monthly spend, but we store individual base points
      totalPoints: catData.basePoints
    };

    setTransactions(prev => [newTxn, ...prev]);
    addToast('New transaction added successfully!', 'success');
  };

  // Helper: Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    addToast('Transaction removed successfully.', 'info');
  };

  // Reset all transactions to default
  const resetAllData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setSettings(DEFAULT_SETTINGS);
    setCalculatorSpends({
      fuel: '',
      groceries: '',
      dining: '',
      shopping: '',
      travel: '',
      entertainment: '',
      others: ''
    });
    setCalculatorResult(null);
    addToast('All transactions and settings reset to defaults.', 'warning');
  };

  // Aggregate monthly spend of current transactions list to compute dashboard metrics
  const getAggregatedMetrics = () => {
    // Start with empty spends for all categories
    const spends = {
      fuel: 0,
      groceries: 0,
      dining: 0,
      shopping: 0,
      travel: 0,
      entertainment: 0,
      others: 0
    };

    transactions.forEach(t => {
      if (spends[t.category] !== undefined) {
        spends[t.category] += parseFloat(t.spendAmount) || 0;
      } else {
        spends.others += parseFloat(t.spendAmount) || 0;
      }
    });

    const rewardMetrics = calculateRewards(spends, settings);
    
    // Add additional transaction-specific meta
    return {
      ...rewardMetrics,
      totalTransactions: transactions.length
    };
  };

  const dashboardMetrics = getAggregatedMetrics();

  // Watch for threshold / cap events on dashboard
  useEffect(() => {
    if (dashboardMetrics.thresholdCrossed) {
      // We check if we already flagged it in local storage to prevent duplicate alerts
      const flaggedThreshold = sessionStorage.getItem('flagged-threshold');
      if (!flaggedThreshold) {
        addToast('Congratulations! You crossed your monthly spend threshold and are now earning Accelerated Points!', 'success');
        sessionStorage.setItem('flagged-threshold', 'true');
      }
    } else {
      sessionStorage.removeItem('flagged-threshold');
    }
  }, [dashboardMetrics.thresholdCrossed]);

  useEffect(() => {
    if (dashboardMetrics.capReached) {
      const flaggedCap = sessionStorage.getItem('flagged-cap');
      if (!flaggedCap) {
        addToast('Warning: You have reached your monthly reward points cap!', 'warning');
        sessionStorage.setItem('flagged-cap', 'true');
      }
    } else {
      sessionStorage.removeItem('flagged-cap');
    }
  }, [dashboardMetrics.capReached]);

  return (
    <RewardContext.Provider
      value={{
        theme,
        toggleTheme,
        activePage,
        setActivePage,
        sidebarCollapsed,
        setSidebarCollapsed,
        settings,
        setSettings,
        transactions,
        setTransactions,
        calculatorSpends,
        setCalculatorSpends,
        calculatorResult,
        setCalculatorResult,
        toasts,
        addToast,
        removeToast,
        saveCalculationAsTransaction,
        addTransaction,
        deleteTransaction,
        resetAllData,
        dashboardMetrics
      }}
    >
      {children}
    </RewardContext.Provider>
  );
}

export function useReward() {
  const context = useContext(RewardContext);
  if (!context) {
    throw new Error('useReward must be used within a RewardProvider');
  }
  return context;
}
