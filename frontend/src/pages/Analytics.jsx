import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { transactionService } from "../services/api";
import {
  ArrowLeft,
  RefreshCw,
  TrendingUp,
  PieChart,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import AnalyticsDashboard from "../components/AnalyticsDashboard";
import LoadingSpinner from "../components/LoadingSpinner";

const Analytics = () => {
  const { user } = useAuth();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAllData = async () => {
    try {
      setLoading(true);

      // Fetch all data in parallel
      const [analyticsRes, incomesRes, expensesRes] = await Promise.all([
        transactionService.getAnalytics(),
        transactionService.getIncomes({ limit: 1000 }),
        transactionService.getExpenses({ limit: 1000 }),
      ]);

      if (analyticsRes.data.success) {
        setAnalyticsData(analyticsRes.data.data);
      }

      if (incomesRes.data.success) {
        setIncomes(incomesRes.data.data);
      }

      if (expensesRes.data.success) {
        setExpenses(expensesRes.data.data);
      }
    } catch (error) {
      console.error("Analytics fetch error:", error);
      toast.error("Failed to load analytics data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAllData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft size={20} />
                Back to Dashboard
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Analytics Dashboard
                </h1>
                <p className="text-gray-600">
                  Deep insights into your finances
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                />
                {refreshing ? "Refreshing..." : "Refresh"}
              </button>

              <div className="hidden md:flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-sm">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-sm">Expenses</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm">Balance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-800">Total Income</p>
                <p className="text-2xl font-bold text-green-900">
                  ${analyticsData?.summary.totalIncome.toFixed(2) || "0.00"}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-800">Total Expenses</p>
                <p className="text-2xl font-bold text-red-900">
                  ${analyticsData?.summary.totalExpenses.toFixed(2) || "0.00"}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-red-600" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-800">Net Balance</p>
                <p className="text-2xl font-bold text-blue-900">
                  $
                  {(
                    (analyticsData?.summary.totalIncome || 0) -
                    (analyticsData?.summary.totalExpenses || 0)
                  ).toFixed(2)}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-800">Transactions</p>
                <p className="text-2xl font-bold text-purple-900">
                  {analyticsData?.summary.totalTransactions || 0}
                </p>
              </div>
              <PieChart className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Analytics Dashboard Component */}
        <AnalyticsDashboard incomes={incomes} expenses={expenses} />

        {/* Insights Section */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Financial Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-2">
                Top Income Source
              </h4>
              <p className="text-yellow-900">
                {analyticsData?.categories.income[0]?.name || "No data"} - $
                {analyticsData?.categories.income[0]?.value.toFixed(2) ||
                  "0.00"}
              </p>
            </div>

            <div className="p-4 bg-red-50 rounded-lg">
              <h4 className="font-medium text-red-800 mb-2">Highest Expense</h4>
              <p className="text-red-900">
                {analyticsData?.categories.expense[0]?.name || "No data"} - $
                {analyticsData?.categories.expense[0]?.value.toFixed(2) ||
                  "0.00"}
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">Savings Rate</h4>
              <p className="text-green-900">
                {analyticsData?.summary.totalIncome > 0
                  ? (
                      ((analyticsData.summary.totalIncome -
                        analyticsData.summary.totalExpenses) /
                        analyticsData.summary.totalIncome) *
                      100
                    ).toFixed(1) + "%"
                  : "0%"}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
