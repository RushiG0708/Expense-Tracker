const mongoose = require("mongoose");

const Income = require("../models/Income");
const Expense = require("../models/Expense");

// @desc    Get all incomes for a user
// @route   GET /api/incomes
// @access  Private
const getIncomes = async (req, res, next) => {
  try {
    // Get query parameters
    const { page = 1, limit = 10, category, startDate, endDate } = req.query;

    // Build query
    let query = { user: req.user.id };

    // Filter by category if provided
    if (category) {
      query.category = category;
    }

    // Filter by date range if provided
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // Execute query with pagination
    const incomes = await Income.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count for pagination info
    const total = await Income.countDocuments(query);

    res.status(200).json({
      success: true,
      count: incomes.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      data: incomes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single income
// @route   GET /api/incomes/:id
// @access  Private
const getIncome = async (req, res, next) => {
  try {
    const income = await Income.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    res.status(200).json({
      success: true,
      data: income,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new income
// @route   POST /api/incomes
// @access  Private
const createIncome = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    const income = await Income.create(req.body);

    res.status(201).json({
      success: true,
      message: "Income created successfully",
      data: income,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update income
// @route   PUT /api/incomes/:id
// @access  Private
const updateIncome = async (req, res, next) => {
  try {
    let income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    // Make sure user owns the income
    if (income.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Not authorized to update this income",
      });
    }

    income = await Income.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Income updated successfully",
      data: income,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete income
// @route   DELETE /api/incomes/:id
// @access  Private
const deleteIncome = async (req, res, next) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    // Make sure user owns the income
    if (income.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Not authorized to delete this income",
      });
    }

    await income.deleteOne();

    res.status(200).json({
      success: true,
      message: "Income deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all expenses for a user
// @route   GET /api/expenses
// @access  Private
const getExpenses = async (req, res, next) => {
  try {
    // Get query parameters
    const { page = 1, limit = 10, category, startDate, endDate } = req.query;

    // Build query
    let query = { user: req.user.id };

    // Filter by category if provided
    if (category) {
      query.category = category;
    }

    // Filter by date range if provided
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // Execute query with pagination
    const expenses = await Expense.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count for pagination info
    const total = await Expense.countDocuments(query);

    res.status(200).json({
      success: true,
      count: expenses.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      data: expenses,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single expense
// @route   GET /api/expenses/:id
// @access  Private
const getExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new expense
// @route   POST /api/expenses
// @access  Private
const createExpense = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    const expense = await Expense.create(req.body);

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update expense
// @route   PUT /api/expenses/:id
// @access  Private
const updateExpense = async (req, res, next) => {
  try {
    let expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    // Make sure user owns the expense
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Not authorized to update this expense",
      });
    }

    expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    // Make sure user owns the expense
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Not authorized to delete this expense",
      });
    }

    await expense.deleteOne();

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/transactions/stats
// @access  Private
// @desc    Get dashboard statistics
// @route   GET /api/transactions/stats
// @access  Private
const getTransactionStats = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const totalIncomeAgg = await Income.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalExpenseAgg = await Expense.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalIncome = totalIncomeAgg.length > 0 ? totalIncomeAgg[0].total : 0;

    const totalExpenses =
      totalExpenseAgg.length > 0 ? totalExpenseAgg[0].total : 0;

    const balance = totalIncome - totalExpenses;

    res.status(200).json({
      success: true,
      data: {
        totals: {
          income: totalIncome,
          expenses: totalExpenses,
          balance,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get analytics data
// @route   GET /api/transactions/analytics
// @access  Private
const getAnalyticsData = async (req, res, next) => {
  try {
    const mongoose = require("mongoose");
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const { startDate, endDate } = req.query;

    // Build match query
    const matchQuery = { user: userId };
    if (startDate || endDate) {
      matchQuery.date = {};
      if (startDate) matchQuery.date.$gte = new Date(startDate);
      if (endDate) matchQuery.date.$lte = new Date(endDate);
    }

    // Get monthly income data
    const monthlyIncomeData = await Income.aggregate([
      {
        $match: matchQuery,
      },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
          },
          income: { $sum: "$amount" },
          transactionCount: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
    ]);

    // Get monthly expense data
    const monthlyExpenseData = await Expense.aggregate([
      {
        $match: matchQuery,
      },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
          },
          expenses: { $sum: "$amount" },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
    ]);

    // Get category breakdown for income
    const incomeByCategory = await Income.aggregate([
      {
        $match: matchQuery,
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { total: -1 },
      },
    ]);

    // Get category breakdown for expenses
    const expenseByCategory = await Expense.aggregate([
      {
        $match: matchQuery,
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { total: -1 },
      },
    ]);

    // Format monthly data for response
    const formattedMonthlyData = monthlyIncomeData.map((item) => {
      const monthExpense = monthlyExpenseData.find(
        (e) => e._id.year === item._id.year && e._id.month === item._id.month
      ) || { expenses: 0 };

      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const monthName = monthNames[item._id.month - 1];

      return {
        month: `${monthName} ${item._id.year}`,
        income: item.income,
        expenses: monthExpense.expenses,
        balance: item.income - monthExpense.expenses,
        transactionCount: item.transactionCount,
      };
    });

    // Calculate totals
    const totalIncome = monthlyIncomeData.reduce(
      (sum, item) => sum + item.income,
      0
    );
    const totalExpenses = monthlyExpenseData.reduce(
      (sum, item) => sum + item.expenses,
      0
    );
    const totalTransactions =
      monthlyIncomeData.reduce((sum, item) => sum + item.transactionCount, 0) +
      monthlyExpenseData.reduce((sum, item) => sum + (item.count || 0), 0);

    res.status(200).json({
      success: true,
      data: {
        monthlyData: formattedMonthlyData,
        categories: {
          income: incomeByCategory.map((item) => ({
            name: item._id,
            value: item.total,
            count: item.count,
          })),
          expense: expenseByCategory.map((item) => ({
            name: item._id,
            value: item.total,
            count: item.count,
          })),
        },
        summary: {
          totalIncome,
          totalExpenses,
          totalTransactions,
          netBalance: totalIncome - totalExpenses,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getIncomes,
  getIncome,
  createIncome,
  updateIncome,
  deleteIncome,
  getExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
  getTransactionStats,
  getAnalyticsData,
};
