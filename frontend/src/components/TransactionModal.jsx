import React, { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';
import { modalStyles } from '../assets/dummyStyles';

const EXPENSE_CATEGORIES = ['Food', 'Housing', 'Transport', 'Shopping', 'Entertainment', 'Utilities', 'Healthcare', 'Other'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Bonus', 'Other'];

const TransactionModal = ({ isOpen, onClose, onSuccess }) => {
  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(newType === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const endpoint = type === 'income' 
        ? 'https://expense-tracker-api-y9ly.onrender.com/api/income/add' 
        : 'https://expense-tracker-api-y9ly.onrender.com/api/expense/add';

      const response = await axios.post(
        endpoint,
        {
          description,
          amount: Number(amount),
          category,
          date
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.data.success) {
        // Reset form
        setDescription('');
        setAmount('');
        setDate(new Date().toISOString().split('T')[0]);
        // Trigger dashboard refresh and close modal
        onSuccess();
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add transaction');
    } finally {
      setLoading(false);
    }
  };

  const activeColor = type === 'expense' ? modalStyles.colorClasses.orange : modalStyles.colorClasses.teal;
  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className={modalStyles.overlay}>
      <div className={modalStyles.modalContainer}>
        
        {/* Header */}
        <div className={modalStyles.modalHeader}>
          <h2 className={modalStyles.modalTitle}>Add Transaction</h2>
          <button onClick={onClose} className={modalStyles.closeButton}>
            <X size={24} />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className={modalStyles.form}>
          
          {/* Type Toggle */}
          <div className={modalStyles.typeButtonContainer}>
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={modalStyles.typeButton(type === 'expense', modalStyles.colorClasses.orange.typeButtonSelected)}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={modalStyles.typeButton(type === 'income', modalStyles.colorClasses.teal.typeButtonSelected)}
            >
              Income
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className={modalStyles.label}>Amount ($)</label>
            <input
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={modalStyles.input(activeColor.ring)}
              placeholder="0.00"
            />
          </div>

          {/* Description */}
          <div>
            <label className={modalStyles.label}>Description</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={modalStyles.input(activeColor.ring)}
              placeholder="e.g., Groceries, Salary"
            />
          </div>

          {/* Category */}
          <div>
            <label className={modalStyles.label}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={modalStyles.input(activeColor.ring)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className={modalStyles.label}>Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={modalStyles.input(activeColor.ring)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={modalStyles.submitButton(activeColor.button)}
          >
            {loading ? 'Saving...' : 'Save Transaction'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default TransactionModal;