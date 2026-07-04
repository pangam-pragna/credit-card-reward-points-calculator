import React from 'react';

export function DashboardSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* 4 Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="skeleton skeleton-text" style={{ width: '40%', height: '14px' }} />
              <div className="skeleton skeleton-circle" style={{ width: '32px', height: '32px' }} />
            </div>
            <div className="skeleton skeleton-title" style={{ width: '70%', height: '28px', margin: '8px 0 0 0' }} />
            <div className="skeleton skeleton-text" style={{ width: '30%', height: '12px' }} />
          </div>
        ))}
      </div>

      {/* 2 Big Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '20px' }}>
        {[1, 2].map(i => (
          <div key={i} className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="skeleton skeleton-title" style={{ width: '50%', height: '20px' }} />
            <div className="skeleton" style={{ flexGrow: 1, borderRadius: '8px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="skeleton skeleton-title" style={{ width: '30%', height: '24px' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '15px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="skeleton skeleton-text" style={{ flexGrow: 1, height: '16px' }} />
          ))}
        </div>
        {[1, 2, 3, 4, 5].map(row => (
          <div key={row} style={{ display: 'flex', gap: '15px', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
            {[1, 2, 3, 4, 5].map(col => (
              <div key={col} className="skeleton skeleton-text" style={{ flexGrow: 1, height: '14px' }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
