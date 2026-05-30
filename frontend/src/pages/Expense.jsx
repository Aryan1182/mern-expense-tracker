import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { expensePageStyles, dashboardStyles } from '../assets/dummyStyles';
import { 
  ArrowDownCircle, 
  Trash2, 
  Download, 
  PlusCircle,
  AlertCircle
} from 'lucide-react';
import TransactionModal from '../components/TransactionModal';

const Expense = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('https://expense-tracker-api-y9ly.onrender.com/api/expense/get', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExpenses(response.data);
    } catch (err) {
      setError('Failed to fetch expense records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense record?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://expense-tracker-api-y9ly.onrender.com/api/expense/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh the list after deletion
      setRefreshTrigger(prev => prev + 1);
    } catch (err) {
      alert('Failed to delete transaction');
    }
  };

  const handleExport = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('https://expense-tracker-api-y9ly.onrender.com/api/expense/downloadexcel', {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob', 
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'expense_details.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to download Excel file');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className={expensePageStyles.container}>
      {/* Header */}
      <div className={expensePageStyles.headerCard}>
        <div className={expensePageStyles.headerContainer}>
          <div>
            <h1 className={expensePageStyles.headerTitle}>Expense History</h1>
            <p className={expensePageStyles.headerSubtitle}>Manage and track all your spending.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleExport} className={expensePageStyles.exportButton}>
              <Download size={18} /> Export
            </button>
            <button onClick={() => setIsModalOpen(true)} className={expensePageStyles.addButton}>
              <PlusCircle size={18} /> Add Expense
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2 shadow-sm">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Expense List */}
      <div className={expensePageStyles.transactionsContainer}>
        <h2 className={expensePageStyles.transactionsTitle}>All Transactions</h2>
        
        {expenses.length === 0 ? (
          <div className={expensePageStyles.emptyState}>
            <div className={expensePageStyles.emptyStateIcon}>
              <ArrowDownCircle className="w-8 h-8 text-orange-500" />
            </div>
            <p className={expensePageStyles.emptyStateText}>No expense records found</p>
            <p className={expensePageStyles.emptyStateSubtext}>Add a new expense to start tracking your spending.</p>
          </div>
        ) : (
          <div className={expensePageStyles.transactionsList}>
            {expenses.map((item) => (
              <div key={item._id} className={dashboardStyles.expenseTransactionItem}>
                <div className={dashboardStyles.transactionContent}>
                  <div className={dashboardStyles.expenseIconContainer}>
                     <ArrowDownCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className={dashboardStyles.transactionDescription}>{item.description}</p>
                    <p className={dashboardStyles.transactionCategory}>
                      {item.category} • {new Date(item.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <p className={dashboardStyles.expenseAmount}>
                    -${item.amount.toFixed(2)}
                  </p>
                  <button 
                    onClick={() => handleDelete(item._id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => setRefreshTrigger(prev => prev + 1)} 
      />
    </div>
  );
};

export default Expense;