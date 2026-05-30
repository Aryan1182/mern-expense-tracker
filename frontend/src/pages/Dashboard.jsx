import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { dashboardStyles } from '../assets/dummyStyles';
import { 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Wallet, 
  Activity,
  AlertCircle
} from 'lucide-react';
import TransactionModal from '../components/TransactionModal';
import ExpenseChart from '../components/ExpenseChart';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('https://expense-tracker-api-y9ly.onrender.com/api/dashboard', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success) {
          setData(response.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className={`${dashboardStyles.container} flex justify-center items-center h-screen`}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${dashboardStyles.container} flex justify-center items-center h-screen`}>
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={dashboardStyles.container}>
      {/* Header */}
      <div className={dashboardStyles.headerContainer}>
        <div className={dashboardStyles.headerContent}>
          <div>
            <h1 className={dashboardStyles.headerTitle}>Overview</h1>
            <p className={dashboardStyles.headerSubtitle}>Here is your monthly financial summary.</p>
          </div>
          <button 
            className={dashboardStyles.addButton}
            onClick={() => setIsModalOpen(true)}
          >
            + Add Transaction
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className={dashboardStyles.summaryGrid}>
        {/* Balance Card (Savings from backend) */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <p className="text-sm text-gray-600">Net Monthly Balance</p>
            <div className={dashboardStyles.walletIconContainer}>
              <Wallet className="w-5 h-5 text-teal-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">
            ${data?.savings?.toFixed(2) || '0.00'}
          </h2>
        </div>

        {/* Income Card */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <p className="text-sm text-gray-600">Monthly Income</p>
            <div className="p-2 bg-green-100 rounded-lg">
              <ArrowUpCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">
            ${data?.monthlyIncome?.toFixed(2) || '0.00'}
          </h2>
        </div>

        {/* Expense Card */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <p className="text-sm text-gray-600">Monthly Expenses</p>
            <div className="p-2 bg-orange-100 rounded-lg">
              <ArrowDownCircle className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">
            ${data?.monthlyExpense?.toFixed(2) || '0.00'}
          </h2>
        </div>
      </div>

      <ExpenseChart data={data?.expenseDistribution} />

      {/* Recent Transactions List */}
      <div className={dashboardStyles.listContainer}>
        <div className={dashboardStyles.listHeader}>
          <h2 className={dashboardStyles.listTitle}>
            <Activity className="w-5 h-5 text-teal-500" />
            Recent Transactions
          </h2>
        </div>
        
        <div className={dashboardStyles.transactionList}>
          {data?.recentTransactions?.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No transactions found for this month.
            </div>
          ) : (
            data?.recentTransactions?.slice(0, 5).map((transaction) => (
              <div 
                key={transaction._id} 
                className={transaction.type === 'income' 
                  ? dashboardStyles.incomeTransactionItem 
                  : dashboardStyles.expenseTransactionItem}
              >
                <div className={dashboardStyles.transactionContent}>
                  <div className={transaction.type === 'income' ? dashboardStyles.incomeIconContainer : dashboardStyles.expenseIconContainer}>
                     {transaction.type === 'income' ? <ArrowUpCircle className="w-5 h-5" /> : <ArrowDownCircle className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className={dashboardStyles.transactionDescription}>{transaction.description}</p>
                    <p className={dashboardStyles.transactionCategory}>
                      {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className={transaction.type === 'income' ? dashboardStyles.incomeAmount : dashboardStyles.expenseAmount}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
      {/* Place this right before the last closing </div> */}
    <TransactionModal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)} 
      onSuccess={() => setRefreshTrigger(prev => prev + 1)} 
    />
  </div>
    
  );
};

export default Dashboard;