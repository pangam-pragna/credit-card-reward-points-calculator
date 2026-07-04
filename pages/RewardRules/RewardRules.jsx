import React, { useState } from 'react';
import { useReward } from '../../context/RewardContext';
import { FAQS } from '../../utils/mockData';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Info, 
  CheckCircle, 
  XCircle, 
  BookOpen, 
  Zap, 
  ShieldAlert, 
  CheckSquare 
} from 'lucide-react';

export default function RewardRules() {
  const { settings } = useReward();
  const [openFAQIndex, setOpenFAQIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  const categories = [
    { key: 'travel', label: 'Travel Services', rate: settings.categoryRates.travel, detail: 'Flights, Hotels, Cruises, and Car Rental bookings' },
    { key: 'dining', label: 'Dining & Cafes', rate: settings.categoryRates.dining, detail: 'Restaurants, Fast Food, and Food Delivery apps' },
    { key: 'groceries', label: 'Groceries', rate: settings.categoryRates.groceries, detail: 'Supermarkets, Bakery stores, and local food items' },
    { key: 'entertainment', label: 'Entertainment', rate: settings.categoryRates.entertainment, detail: 'Cinema, Streaming apps (Netflix, Spotify), and sports' },
    { key: 'shopping', label: 'Retail Shopping', rate: settings.categoryRates.shopping, detail: 'Apparel, electronics, department stores, and online hubs' },
    { key: 'fuel', label: 'Fuel Stations', rate: settings.categoryRates.fuel, detail: 'Gas stations, vehicle recharging, petrol pumps' },
    { key: 'others', label: 'Others / General', rate: settings.categoryRates.others, detail: 'Utility, insurance, medical fees, and generic vendors' }
  ];

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Reward Earning Rules</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Comprehensive guide to earning multipliers, limits, and threshold tiers.</p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          marginBottom: '28px'
        }}
        className="rules-policies-grid"
      >
        {/* Policy Details Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Base rates card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={18} color="var(--primary)" />
              Base Multiplier Rates
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {categories.map(c => (
                <div 
                  key={c.key} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{c.label}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{c.detail}</span>
                  </div>
                  <span 
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      padding: '4px 10px',
                      backgroundColor: 'rgba(37,99,235,0.08)',
                      borderRadius: '12px'
                    }}
                  >
                    {c.rate}x pts/$
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rounding & Caps Summary Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckSquare size={18} color="var(--secondary)" />
              Accrual & Limits Summary
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Zap size={16} color="var(--warning)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Monthly Threshold: </strong>
                  Earning rate increases by an additional +{settings.bonusRate} points per $1 on any spend above {formatCurrency(settings.threshold)} in the month.
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <ShieldAlert size={16} color="var(--danger)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Monthly Points Cap: </strong>
                  The absolute ceiling for accumulated reward points is {formatPoints(settings.cap)} points. Any calculated points exceeding this are discarded.
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Info size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Rounding Policy: </strong>
                  Points are rounded down to the nearest integer per category. No fractional points are allocated.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inclusions and Exclusions Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              Transaction Elegibility
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {/* Inclusions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 700 }}>
                  <CheckCircle size={16} />
                  Eligible Purchases
                </div>
                <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>Retail store shopping</li>
                  <li>Airline & travel bookings</li>
                  <li>Restaurant dining & cafes</li>
                  <li>Monthly utility bills</li>
                  <li>Groceries & supermarkets</li>
                  <li>Gas & EV charging stations</li>
                </ul>
              </div>

              {/* Exclusions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--danger)', fontSize: '0.85rem', fontWeight: 700 }}>
                  <XCircle size={16} />
                  Ineligible Transactions
                </div>
                <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li>ATM Cash withdrawals</li>
                  <li>Credit balance transfers</li>
                  <li>Traveler checks purchases</li>
                  <li>Foreign currency exchanges</li>
                  <li>Wallet balance reloads</li>
                  <li>Late fee charges</li>
                </ul>
              </div>
            </div>
          </div>

          {/* FAQs Expandable Accordions */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={18} color="var(--primary)" />
              Frequently Asked Questions
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }} id="faq-accordions-tray">
              {FAQS.map((faq, index) => {
                const isOpen = openFAQIndex === index;
                return (
                  <div key={index} className="accordion">
                    <div 
                      className="accordion-header" 
                      onClick={() => toggleFAQ(index)}
                      style={{ borderBottom: isOpen ? '1px solid var(--border-color)' : 'none' }}
                    >
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', paddingRight: '12px' }}>
                        {faq.question}
                      </span>
                      {isOpen ? <ChevronUp size={16} color="var(--text-secondary)" /> : <ChevronDown size={16} color="var(--text-secondary)" />}
                    </div>
                    {isOpen && (
                      <div className="accordion-content" style={{ marginTop: '12px' }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
