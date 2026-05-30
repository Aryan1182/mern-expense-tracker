import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { incomeStyles, dashboardStyles } from '../assets/dummyStyles';
import { 
  ArrowUpCircle, 
  Trash2, 
  Download, 
  PlusCircle,
  AlertCircle
} from 'lucide-react';
import TransactionModal from '../components/TransactionModal';

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fetchIncomes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('https://expense-tracker-api-y9ly.onrender.com/api/income/get', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIncomes(response.data);
    } catch (err) {
      setError('Failed to fetch income records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://expense-tracker-api-y9ly.onrender.com/api/income/delete/${id}`, {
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
      // Using blob response type to handle file download in Axios
      const response = await axios.get('https://expense-tracker-api-y9ly.onrender.com/api/income/downloadexcel', {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob', 
      });
      
      // Create a temporary link to download the file
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'income_details.xlsx');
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className={incomeStyles.wrapper}>
      {/* Header */}
      <div className={incomeStyles.headerContainer}>
        <div className={incomeStyles.header}>
          <div>
            <h1 className={incomeStyles.headerTitle}>Income History</h1>
            <p className={incomeStyles.headerSubtitle}>Manage and track all your income sources.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleExport} className={incomeStyles.exportButton}>
              <Download size={18} /> Export
            </button>
            <button onClick={() => setIsModalOpen(true)} className={incomeStyles.addButton}>
              <PlusCircle size={18} /> Add Income
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Income List */}
      <div className={incomeStyles.listContainer}>
        <h2 className={incomeStyles.sectionTitle}>All Transactions</h2>
        
        {incomes.length === 0 ? (
          <div className={incomeStyles.emptyStateContainer}>
            <div className={incomeStyles.emptyStateIcon}>
              <ArrowUpCircle className="w-8 h-8 text-green-500" />
            </div>
            <p className={incomeStyles.emptyStateText}>No income records found</p>
          </div>
        ) : (
          <div className={incomeStyles.transactionList}>
            {incomes.map((item) => (
              <div key={item._id} className={dashboardStyles.incomeTransactionItem}>
                <div className={dashboardStyles.transactionContent}>
                  <div className={dashboardStyles.incomeIconContainer}>
                     <ArrowUpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className={dashboardStyles.transactionDescription}>{item.description}</p>
                    <p className={dashboardStyles.transactionCategory}>
                      {item.category} • {new Date(item.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <p className={dashboardStyles.incomeAmount}>
                    +${item.amount.toFixed(2)}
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

export default Income;