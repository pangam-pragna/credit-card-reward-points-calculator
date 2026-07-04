import React from 'react';
import { useReward } from '../../context/RewardContext';
import { 
  BarChart, 
  Bar, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart, 
  Pie,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';

export default function Charts({ type, result }) {
  const { dashboardMetrics, settings } = useReward();
  
  // Resolve which result to show: passed props (calculator) or overall dashboard metrics
  const dataMetrics = result || dashboardMetrics;

  const categoryColors = {
    travel: '#3b82f6', // Blue
    dining: '#ec4899', // Pink
    groceries: '#10b981', // Emerald
    entertainment: '#8b5cf6', // Violet
    shopping: '#06b6d4', // Cyan
    fuel: '#f59e0b', // Yellow
    others: '#6b7280' // Grey
  };

  const getLabel = (key) => {
    if (key === 'fuel') return 'Fuel';
    if (key === 'groceries') return 'Groceries';
    if (key === 'dining') return 'Dining';
    if (key === 'shopping') return 'Shopping';
    if (key === 'travel') return 'Travel';
    if (key === 'entertainment') return 'Entertainment';
    return 'Others';
  };

  // 1. Data for Spend by Category & Points by Category
  const categoryData = Object.keys(dataMetrics.categoryBreakdown).map(key => {
    const item = dataMetrics.categoryBreakdown[key];
    return {
      name: getLabel(key),
      spend: item.spend,
      points: item.totalPoints,
      color: categoryColors[key]
    };
  }).filter(item => item.spend > 0 || item.points > 0);

  // Fallback for empty state
  const hasData = categoryData.length > 0;

  // 2. Stacked Bar Data (Base vs Bonus Points)
  const stackedData = Object.keys(dataMetrics.categoryBreakdown).map(key => {
    const item = dataMetrics.categoryBreakdown[key];
    return {
      name: getLabel(key),
      Base: item.basePoints,
      Bonus: item.bonusPoints
    };
  }).filter(item => item.Base > 0 || item.Bonus > 0);

  // 3. Historical Spending Trend (with live updating current month)
  const trendData = [
    { month: 'Jan', Spend: 2800, Points: 5200 },
    { month: 'Feb', Spend: 3400, Points: 7100 },
    { month: 'Mar', Spend: 4100, Points: 9200 },
    { month: 'Apr', Spend: 3200, Points: 6500 },
    { month: 'May', Spend: 5600, Points: 13500 },
    { month: 'Jun (Current)', Spend: dataMetrics.totalSpend, Points: dataMetrics.totalPointsEarned }
  ];

  // 4. Gauge Chart Data for Cap Utilization
  const currentPoints = dataMetrics.totalPointsEarned;
  const remainingCap = dataMetrics.remainingRewardPointsAllowed;
  const capReached = dataMetrics.capReached;
  
  const gaugeData = [
    { name: 'Earned Points', value: currentPoints, color: capReached ? 'var(--danger)' : 'var(--secondary)' },
    { name: 'Remaining Allowed', value: remainingCap, color: 'var(--border-color)' }
  ];

  // Custom tooltips
  const CurrencyTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '10px', borderRadius: '6px', boxShadow: 'var(--shadow-md)' }}>
          <p style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--text-primary)' }}>{payload[0].name}</p>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  const PointsTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '10px', borderRadius: '6px', boxShadow: 'var(--shadow-md)' }}>
          <p style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--text-primary)' }}>{payload[0].name}</p>
          <p style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '0.9rem' }}>{formatPoints(payload[0].value)} pts</p>
        </div>
      );
    }
    return null;
  };

  if (type === 'spend-bar') {
    return (
      <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>Category-wise Spending</h3>
        {!hasData ? (
          <EmptyChartState text="No spend data available to display." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip content={<CurrencyTooltip />} />
              <Bar dataKey="spend" radius={[4, 4, 0, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  }

  if (type === 'points-pie') {
    return (
      <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>Reward Points by Category</h3>
        {!hasData ? (
          <EmptyChartState text="No points accumulated yet." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={3}
                dataKey="points"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PointsTooltip />} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontFamily: 'var(--font-sans)' }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  }

  if (type === 'spend-trend') {
    return (
      <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>Monthly Spending Trend</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
            <YAxis stroke="var(--text-secondary)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
            <Tooltip formatter={(v) => [`$${formatPoints(v)}`, 'Spend']} labelStyle={{ color: 'var(--text-primary)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '6px' }} />
            <Area type="monotone" dataKey="Spend" stroke="var(--primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorSpend)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === 'points-stacked') {
    return (
      <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>Base vs Bonus Points</h3>
        {!hasData ? (
          <EmptyChartState text="No points breakdown details." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stackedData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip labelStyle={{ color: 'var(--text-primary)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '6px' }} />
              <Legend iconType="rect" wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="Base" stackId="a" fill="var(--text-secondary)" opacity={0.65} radius={[0, 0, 0, 0]} />
              <Bar dataKey="Bonus" stackId="a" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  }

  if (type === 'cap-gauge') {
    const percentageUsed = Math.min(Math.round((currentPoints / settings.cap) * 100), 100);
    return (
      <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, width: '100%', marginBottom: '16px', textAlign: 'left' }}>Reward Cap Utilization</h3>
        
        <div style={{ position: 'relative', width: '100%', height: '200px', display: 'flex', justifyContent: 'center' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={gaugeData}
                cx="50%"
                cy="85%"
                startAngle={180}
                endAngle={0}
                innerRadius={70}
                outerRadius={100}
                paddingAngle={0}
                dataKey="value"
              >
                {gaugeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          
          {/* Centered statistics label */}
          <div 
            style={{
              position: 'absolute',
              bottom: '15%',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <span style={{ fontSize: '2rem', fontWeight: 800, color: capReached ? 'var(--danger)' : 'var(--text-primary)', lineHeight: '1.1' }}>
              {percentageUsed}%
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '4px' }}>
              {formatPoints(currentPoints)} / {formatPoints(settings.cap)} pts
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', width: '100%', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: capReached ? 'var(--danger)' : 'var(--secondary)' }} />
            <span>Earned Points</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--border-color)' }} />
            <span>Remaining Cap</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

function EmptyChartState({ text }) {
  return (
    <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', border: '1px dashed var(--border-color)', borderRadius: '8px', margin: '10px 0' }}>
      {text}
    </div>
  );
}
