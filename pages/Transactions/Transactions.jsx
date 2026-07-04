import React, { useState } from 'react';
import { useReward } from '../../context/RewardContext';
import { formatCurrency, formatPoints } from '../../utils/rewardRules';
import { 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Trash2, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  X,
  Calendar,
  CreditCard
} from 'lucide-react';

export default function Transactions() {
  const { transactions, deleteTransaction, addTransaction } = useReward();
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc'); // date-desc, date-asc, spend-desc, spend-asc, points-desc, points-asc
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Add transaction modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTxn, setNewTxn] = useState({
    merchant: '',
    category: 'shopping',
    spendAmount: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = [
    { key: 'travel', label: 'Travel' },
    { key: 'dining', label: 'Dining' },
    { key: 'groceries', label: 'Groceries' },
    { key: 'entertainment', label: 'Entertainment' },
    { key: 'shopping', label: 'Shopping' },
    { key: 'fuel', label: 'Fuel' },
    { key: 'others', label: 'Others' }
  ];

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  // Filter & Search Logic
  const filteredTxns = transactions.filter(t => {
    const matchesSearch = t.merchant.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Sorting Logic
  const sortedTxns = [...filteredTxns].sort((a, b) => {
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'spend-desc') return b.spendAmount - a.spendAmount;
    if (sortBy === 'spend-asc') return a.spendAmount - b.spendAmount;
    if (sortBy === 'points-desc') return b.totalPoints - a.totalPoints;
    if (sortBy === 'points-asc') return a.totalPoints - b.totalPoints;
    return 0;
  });

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedTxns.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedTxns.length / itemsPerPage);

  const handlePageChange = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setNewTxn({
      merchant: '',
      category: 'shopping',
      spendAmount: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleInputChange = (field, val) => {
    setNewTxn(prev => ({ ...prev, [field]: val }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newTxn.merchant.trim()) {
      alert('Please enter a merchant name.');
      return;
    }
    const spend = parseFloat(newTxn.spendAmount);
    if (isNaN(spend) || spend <= 0) {
      alert('Please enter a valid positive spend amount.');
      return;
    }

    addTransaction({
      merchant: newTxn.merchant,
      category: newTxn.category,
      spendAmount: spend,
      date: newTxn.date
    });

    handleCloseModal();
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'travel': return 'badge-primary';
      case 'groceries': return 'badge-success';
      case 'dining': return 'badge-danger';
      case 'shopping': return 'badge-primary';
      case 'fuel': return 'badge-warning';
      case 'others':
      default: return 'badge-secondary';
    }
  };

  return (
    <div className="page-container">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Monthly Transactions</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Detailed billing cycle statements and reward points breakdown.</p>
        </div>

        <button className="btn btn-primary" onClick={handleOpenModal} id="btn-add-txn">
          <Plus size={16} />
          Add Transaction
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div 
        className="card" 
        style={{ 
          padding: '16px 24px', 
          marginBottom: '20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          flexWrap: 'wrap', 
          gap: '14px' 
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexGrow: 1, maxWidth: '400px', width: '100%' }}>
          <Search size={18} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search by Merchant or ID..." 
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              color: 'var(--text-primary)',
              width: '100%',
              fontSize: '0.9rem',
              outline: 'none'
            }}
            id="input-txn-search"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {/* Category Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <SlidersHorizontal size={14} color="var(--text-secondary)" />
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                fontSize: '0.85rem'
              }}
              id="select-txn-category"
            >
              <option value="all">All Categories</option>
              {categories.map(c => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </div>

          {/* Sort Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ArrowUpDown size={14} color="var(--text-secondary)" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                fontSize: '0.85rem'
              }}
              id="select-txn-sort"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="spend-desc">Spend: High to Low</option>
              <option value="spend-asc">Spend: Low to High</option>
              <option value="points-desc">Points: High to Low</option>
              <option value="points-asc">Points: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
          <table className="table" id="tbl-transactions-ledger">
            <thead>
              <tr>
                <th>Txn ID</th>
                <th>Date</th>
                <th>Merchant</th>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>Spend</th>
                <th style={{ textAlign: 'right' }}>Points</th>
                <th style={{ textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                    No matching transactions found.
                  </td>
                </tr>
              ) : (
                currentItems.map(t => (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--primary)' }}>{t.id}</td>
                    <td>{t.date}</td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.merchant}</td>
                    <td>
                      <span className={`badge ${getCategoryBadgeClass(t.category)}`}>
                        {capitalize(t.category)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {formatCurrency(t.spendAmount)}
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--secondary)' }}>
                      {formatPoints(t.totalPoints)}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => deleteTransaction(t.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'var(--danger)',
                          padding: '4px',
                          display: 'inline-flex',
                          alignItems: 'center'
                        }}
                        title="Delete Transaction"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Tray */}
        {totalPages > 1 && (
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '16px 24px',
              borderTop: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-primary)'
            }}
          >
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredTxns.length)} of {filteredTxns.length} records
            </span>

            <div style={{ display: 'flex', gap: '6px' }}>
              <button 
                className="btn btn-secondary" 
                onClick={() => handlePageChange(currentPage - 1)} 
                disabled={currentPage === 1}
                style={{ padding: '6px 12px', fontSize: '0.8rem', opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
              >
                <ChevronLeft size={14} />
                Prev
              </button>
              
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  onClick={() => handlePageChange(index + 1)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: currentPage === index + 1 ? 'var(--primary)' : 'var(--bg-card)',
                    color: currentPage === index + 1 ? '#ffffff' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {index + 1}
                </button>
              ))}

              <button 
                className="btn btn-secondary" 
                onClick={() => handlePageChange(currentPage + 1)} 
                disabled={currentPage === totalPages}
                style={{ padding: '6px 12px', fontSize: '0.8rem', opacity: currentPage === totalPages ? 0.5 : 1, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
              >
                Next
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal dialog overlay */}
      {isModalOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)'
          }}
          onClick={handleCloseModal}
        >
          <div 
            className="card" 
            style={{ 
              maxWidth: '450px', 
              width: '90%', 
              padding: '24px',
              animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={handleCloseModal}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-secondary)'
              }}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <CreditCard size={20} color="var(--primary)" />
              Add Transaction Record
            </h3>

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Merchant Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Whole Foods Market" 
                  value={newTxn.merchant}
                  onChange={(e) => handleInputChange('merchant', e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Category</label>
                  <select 
                    className="form-input"
                    value={newTxn.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                  >
                    {categories.map(c => (
                      <option key={c.key} value={c.key}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Spend Amount ($)</label>
                  <input 
                    type="number" 
                    min="0" 
                    step="0.01" 
                    className="form-input" 
                    placeholder="0.00" 
                    value={newTxn.spendAmount}
                    onChange={(e) => handleInputChange('spendAmount', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Transaction Date</label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={newTxn.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary" id="btn-submit-new-txn">Add Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
