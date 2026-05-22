import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { dashboardStyles } from '../assets/dummyStyles';
import { PieChart as PieChartIcon } from 'lucide-react';

const COLORS = ['#0d9488', '#f97316', '#0891b2', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#64748b'];

const ExpenseChart = ({ data }) => {
  // If there's no data or expenses are 0, show a placeholder
  if (!data || data.length === 0) {
    return (
      <div className={dashboardStyles.pieChartContainer}>
        <div className={dashboardStyles.pieChartHeader}>
          <h2 className={dashboardStyles.pieChartTitle}>
            <PieChartIcon className="w-5 h-5 text-teal-500" />
            Expenses by Category
          </h2>
        </div>
        <div className="h-64 flex items-center justify-center text-gray-500">
          No expense data available for this month.
        </div>
      </div>
    );
  }

  // Format data for Recharts (it expects 'name' and 'value' properties)
  const chartData = data.map(item => ({
    name: item.category,
    value: item.amount
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={dashboardStyles.tooltipContent}>
          <p className="font-semibold text-gray-800">{payload[0].name}</p>
          <p className="text-teal-600">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={dashboardStyles.pieChartContainer}>
      <div className={dashboardStyles.pieChartHeader}>
        <div>
          <h2 className={dashboardStyles.pieChartTitle}>
            <PieChartIcon className="w-5 h-5 text-teal-500" />
            Expenses by Category
          </h2>
          <p className={dashboardStyles.pieChartSubtitle}>Your spending distribution</p>
        </div>
      </div>
      
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseChart;