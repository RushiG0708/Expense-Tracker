import { useState, useEffect } from "react";
import { Calendar, Filter, Download } from "lucide-react";
import IncomeExpenseChart from "./charts/IncomeExpenseChart";
import CategoryPieChart from "./charts/CategoryPieChart";
import MonthlyTrendChart from "./charts/MonthlyTrendChart";
import { format, subMonths, startOfMonth, endOfMonth } from "date-fns";

const AnalyticsDashboard = ({ incomes, expenses }) => {
  const [dateRange, setDateRange] = useState({
    start: format(startOfMonth(subMonths(new Date(), 6)), "yyyy-MM-dd"),
    end: format(endOfMonth(new Date()), "yyyy-MM-dd"),
  });
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Process data for charts
  const processChartData = () => {
    // Group by month
    const monthlyData = {};

    [...incomes, ...expenses].forEach((transaction) => {
      const date = new Date(transaction.date);
      const monthKey = format(date, "MMM yyyy");
      const type = transaction.category;

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = {
          month: monthKey,
          income: 0,
          expenses: 0,
          balance: 0,
        };
      }

      if (incomes.includes(transaction)) {
        monthlyData[monthKey].income += transaction.amount;
        monthlyData[monthKey].balance += transaction.amount;
      } else {
        monthlyData[monthKey].expenses += transaction.amount;
        monthlyData[monthKey].balance -= transaction.amount;
      }
    });

    // Convert to array and sort by date
    return Object.values(monthlyData).sort(
      (a, b) => new Date(a.month) - new Date(b.month)
    );
  };

  // Prepare category data
  const prepareCategoryData = (transactions) => {
    const categoryMap = {};

    transactions.forEach((transaction) => {
      const { category, amount } = transaction;
      categoryMap[category] = (categoryMap[category] || 0) + amount;
    });

    return Object.entries(categoryMap)
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2)),
      }))
      .sort((a, b) => b.value - a.value);
  };

  // Prepare trend data
  const prepareTrendData = () => {
    const monthly = processChartData();
    return monthly.map((item) => ({
      month: item.month,
      income: item.income,
      expenses: item.expenses,
    }));
  };

  // Filter transactions by date range
  const filteredIncomes = incomes.filter((income) => {
    const date = new Date(income.date);
    return date >= new Date(dateRange.start) && date <= new Date(dateRange.end);
  });

  const filteredExpenses = expenses.filter((expense) => {
    const date = new Date(expense.date);
    return date >= new Date(dateRange.start) && date <= new Date(dateRange.end);
  });

  const chartData = processChartData();
  const incomeCategoryData = prepareCategoryData(filteredIncomes);
  const expenseCategoryData = prepareCategoryData(filteredExpenses);
  const trendData = prepareTrendData();

  // Get unique categories for filter
  const allCategories = [
    ...new Set([...incomes, ...expenses].map((t) => t.category)),
  ];

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <h3 className="font-medium text-gray-900">Analytics Filters</h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <label className="text-sm text-gray-600">From:</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) =>
                  setDateRange({ ...dateRange, start: e.target.value })
                }
                className="border rounded-lg px-3 py-1 text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <label className="text-sm text-gray-600">To:</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) =>
                  setDateRange({ ...dateRange, end: e.target.value })
                }
                className="border rounded-lg px-3 py-1 text-sm"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border rounded-lg px-3 py-1 text-sm"
            >
              <option value="all">All Categories</option>
              {allCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
          <div>
            Showing data from{" "}
            {format(new Date(dateRange.start), "MMM dd, yyyy")} to{" "}
            {format(new Date(dateRange.end), "MMM dd, yyyy")}
            {selectedCategory !== "all" && ` • Category: ${selectedCategory}`}
          </div>
          <button className="flex items-center gap-1 text-primary-600 hover:text-primary-700">
            <Download size={14} />
            Export Data
          </button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncomeExpenseChart data={chartData} />
        <MonthlyTrendChart data={trendData} />
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CategoryPieChart
          data={incomeCategoryData}
          title="Income by Category"
          type="income"
        />
        <CategoryPieChart
          data={expenseCategoryData}
          title="Expenses by Category"
          type="expense"
        />
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow">
          <p className="text-sm text-gray-500">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-900">
            {filteredIncomes.length + filteredExpenses.length}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow">
          <p className="text-sm text-gray-500">Avg. Income</p>
          <p className="text-2xl font-bold text-green-600">
            $
            {(
              filteredIncomes.reduce((sum, i) => sum + i.amount, 0) /
              (filteredIncomes.length || 1)
            ).toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow">
          <p className="text-sm text-gray-500">Avg. Expense</p>
          <p className="text-2xl font-bold text-red-600">
            $
            {(
              filteredExpenses.reduce((sum, e) => sum + e.amount, 0) /
              (filteredExpenses.length || 1)
            ).toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow">
          <p className="text-sm text-gray-500">Savings Rate</p>
          <p className="text-2xl font-bold text-blue-600">
            {filteredIncomes.length > 0
              ? (
                  ((filteredIncomes.reduce((sum, i) => sum + i.amount, 0) -
                    filteredExpenses.reduce((sum, e) => sum + e.amount, 0)) /
                    filteredIncomes.reduce((sum, i) => sum + i.amount, 0)) *
                  100
                ).toFixed(1) + "%"
              : "0%"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
