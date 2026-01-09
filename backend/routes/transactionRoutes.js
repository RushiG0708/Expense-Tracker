const express = require("express");
const router = express.Router();
const {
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
  getAnalyticsData, // Add this import
} = require("../controllers/transactionController");
const { protect } = require("../middleware/auth");

// Apply protect middleware to all routes
router.use(protect);

// Income routes
router.route("/incomes").get(getIncomes).post(createIncome);

router
  .route("/incomes/:id")
  .get(getIncome)
  .put(updateIncome)
  .delete(deleteIncome);

// Expense routes
router.route("/expenses").get(getExpenses).post(createExpense);

router
  .route("/expenses/:id")
  .get(getExpense)
  .put(updateExpense)
  .delete(deleteExpense);

// Dashboard statistics
router.get("/stats", getTransactionStats);

// Analytics data
router.get("/analytics", getAnalyticsData); // Add this route

module.exports = router;
