import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { transactionService } from "../services/api";
import { BarChart3 } from "lucide-react";

import {
  LogOut,
  User,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
} from "lucide-react";
import toast from "react-hot-toast";
import StatsCard from "../components/StatsCard";
import TransactionModal from "../components/TransactionModal";
import TransactionItem from "../components/TransactionItem";
import LoadingSpinner from "../components/LoadingSpinner";

const Dashboard = () => {
  const { user, logout } = useAuth();

  // State
  const [stats, setStats] = useState({
    totals: { income: 0, expenses: 0, balance: 0 },
  });

  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("income");
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch data
  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch stats
      const statsResponse = await transactionService.getStats();
      if (statsResponse.data.success) {
        setStats(statsResponse.data.data);
      }

      // Fetch recent incomes and expenses
      const [incomesResponse, expensesResponse] = await Promise.all([
        transactionService.getIncomes({ limit: 5 }),
        transactionService.getExpenses({ limit: 5 }),
      ]);

      if (incomesResponse.data.success) {
        setIncomes(incomesResponse.data.data);
      }

      if (expensesResponse.data.success) {
        setExpenses(expensesResponse.data.data);
      }
    } catch (error) {
      toast.error("Failed to fetch data");
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle add transaction
  const handleAddClick = (type) => {
    setModalType(type);
    setEditingTransaction(null);
    setModalOpen(true);
  };

  // Handle edit transaction
  const handleEdit = (transaction, type) => {
    setModalType(type);
    setEditingTransaction(transaction);
    setModalOpen(true);
  };

  // Handle delete transaction
  const handleDelete = async (id, type) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) {
      return;
    }

    try {
      const service =
        type === "income"
          ? transactionService.deleteIncome
          : transactionService.deleteExpense;

      const response = await service(id);

      if (response.data.success) {
        toast.success("Transaction deleted successfully");
        fetchData(); // Refresh ALL data including stats
      }
    } catch (error) {
      toast.error("Failed to delete transaction");
    }
  };

  // Handle modal submit
  // Handle modal submit
  const handleModalSubmit = async (data) => {
    try {
      let response;

      if (editingTransaction) {
        // Update existing
        const service =
          modalType === "income"
            ? transactionService.updateIncome
            : transactionService.updateExpense;

        response = await service(editingTransaction._id, data);
      } else {
        // Create new
        const service =
          modalType === "income"
            ? transactionService.createIncome
            : transactionService.createExpense;

        response = await service(data);
      }

      if (response.data.success) {
        toast.success(
          editingTransaction
            ? "Transaction updated successfully"
            : "Transaction added successfully"
        );
        setModalOpen(false);
        setEditingTransaction(null);
        fetchData(); // Refresh ALL data including stats
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  if (loading && !stats.totals.income && !stats.totals.expenses) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Expense Tracker
              </h1>
              <p className="text-sm text-gray-600">
                Manage your finances efficiently
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {user?.name}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>

              <button
                onClick={() => (window.location.href = "/analytics")}
                className="flex items-center gap-2 px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg"
              >
                <BarChart3 size={16} />
                Analytics
              </button>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-medium text-gray-900">Total Income</h3>
            <p className="mt-2 text-3xl font-bold text-success-600">
              ${stats.totals.income.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">This month</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-medium text-gray-900">
              Total Expenses
            </h3>
            <p className="mt-2 text-3xl font-bold text-danger-600">
              ${stats.totals.expenses.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">This month</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-medium text-gray-900">Balance</h3>
            <p className="mt-2 text-3xl font-bold text-primary-600">
              ${stats.totals.balance.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">Available</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => handleAddClick("income")}
            className="flex items-center gap-2 px-4 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700 transition-colors"
          >
            <Plus size={16} />
            Add Income
          </button>
          <button
            onClick={() => handleAddClick("expense")}
            className="flex items-center gap-2 px-4 py-2 bg-danger-600 text-white rounded-lg hover:bg-danger-700 transition-colors"
          >
            <Plus size={16} />
            Add Expense
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex gap-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "overview"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("incomes")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "incomes"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Incomes
            </button>
            <button
              onClick={() => setActiveTab("expenses")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "expenses"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Expenses
            </button>
          </nav>
        </div>

        {/* Content based on active tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Recent Incomes */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Income
                </h2>
                <button
                  onClick={() => setActiveTab("incomes")}
                  className="text-sm text-primary-600 hover:text-primary-500"
                >
                  View all
                </button>
              </div>
              <div className="divide-y">
                {incomes.length > 0 ? (
                  incomes.map((income) => (
                    <div
                      key={income._id}
                      className="flex items-center justify-between p-4 hover:bg-gray-50"
                    >
                      <div>
                        <h3 className="font-medium">{income.title}</h3>
                        <p className="text-sm text-gray-500">
                          {income.category} •{" "}
                          {new Date(income.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-success-600">
                          +${income.amount.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-4">
                    No income transactions yet
                  </p>
                )}
              </div>
            </div>

            {/* Recent Expenses */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Expenses
                </h2>
                <button
                  onClick={() => setActiveTab("expenses")}
                  className="text-sm text-primary-600 hover:text-primary-500"
                >
                  View all
                </button>
              </div>
              <div className="divide-y">
                {expenses.length > 0 ? (
                  expenses.map((expense) => (
                    <div
                      key={expense._id}
                      className="flex items-center justify-between p-4 hover:bg-gray-50"
                    >
                      <div>
                        <h3 className="font-medium">{expense.title}</h3>
                        <p className="text-sm text-gray-500">
                          {expense.category} •{" "}
                          {new Date(expense.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-danger-600">
                          -${expense.amount.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-4">
                    No expense transactions yet
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "incomes" && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                All Income Transactions
              </h2>
              <button
                onClick={() => handleAddClick("income")}
                className="flex items-center gap-2 px-4 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700 transition-colors"
              >
                <Plus size={16} />
                Add Income
              </button>
            </div>
            <div className="divide-y">
              {incomes.length > 0 ? (
                incomes.map((income) => (
                  <div
                    key={income._id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium">{income.title}</h3>
                      <p className="text-sm text-gray-500">
                        {income.category} •{" "}
                        {new Date(income.date).toLocaleDateString()}
                      </p>
                      {income.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {income.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-success-600">
                        +${income.amount.toFixed(2)}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleEdit(income, "income")}
                          className="text-sm text-primary-600 hover:text-primary-500"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(income._id, "income")}
                          className="text-sm text-danger-600 hover:text-danger-500"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">
                  No income transactions yet. Add your first income!
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "expenses" && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                All Expense Transactions
              </h2>
              <button
                onClick={() => handleAddClick("expense")}
                className="flex items-center gap-2 px-4 py-2 bg-danger-600 text-white rounded-lg hover:bg-danger-700 transition-colors"
              >
                <Plus size={16} />
                Add Expense
              </button>
            </div>
            <div className="divide-y">
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <div
                    key={expense._id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium">{expense.title}</h3>
                      <p className="text-sm text-gray-500">
                        {expense.category} •{" "}
                        {new Date(expense.date).toLocaleDateString()}
                      </p>
                      {expense.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {expense.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-danger-600">
                        -${expense.amount.toFixed(2)}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleEdit(expense, "expense")}
                          className="text-sm text-primary-600 hover:text-primary-500"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(expense._id, "expense")}
                          className="text-sm text-danger-600 hover:text-danger-500"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">
                  No expense transactions yet. Add your first expense!
                </p>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleModalSubmit}
        type={modalType}
        initialData={editingTransaction}
      />
    </div>
  );
};

export default Dashboard;
