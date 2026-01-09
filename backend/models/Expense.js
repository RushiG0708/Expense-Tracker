const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: [true, "Please add a title"],
    trim: true,
    maxlength: [100, "Title cannot be more than 100 characters"],
  },
  amount: {
    type: Number,
    required: [true, "Please add an amount"],
    min: [0, "Amount cannot be negative"],
  },
  category: {
    type: String,
    required: [true, "Please select a category"],
    enum: [
      "Food",
      "Transportation",
      "Rent",
      "Utilities",
      "Entertainment",
      "Healthcare",
      "Education",
      "Shopping",
      "Travel",
      "Other",
    ],
    default: "Other",
  },
  date: {
    type: Date,
    required: [true, "Please add a date"],
    default: Date.now,
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, "Description cannot be more than 500 characters"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create index for faster queries
ExpenseSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model("Expense", ExpenseSchema);
