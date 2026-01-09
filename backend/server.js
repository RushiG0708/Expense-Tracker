const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// Route files
const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Database connection with retry logic
const startServer = async () => {
  try {
    await connectDB();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.log("⚠️ Starting server without database connection...");
    console.log(
      "💡 You can still test API routes, but database operations will fail"
    );
  }

  // Mount routers
  app.use("/api/auth", authRoutes);
  app.use("/api/transactions", transactionRoutes);

  // Basic route for testing
  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "Expense Tracker API is running!",
      version: "1.0.0",
      endpoints: {
        auth: {
          register: "POST /api/auth/register",
          login: "POST /api/auth/login",
          getProfile: "GET /api/auth/me (protected)",
        },
        transactions: {
          incomes: {
            getAll: "GET /api/transactions/incomes (protected)",
            create: "POST /api/transactions/incomes (protected)",
            getOne: "GET /api/transactions/incomes/:id (protected)",
            update: "PUT /api/transactions/incomes/:id (protected)",
            delete: "DELETE /api/transactions/incomes/:id (protected)",
          },
          expenses: {
            getAll: "GET /api/transactions/expenses (protected)",
            create: "POST /api/transactions/expenses (protected)",
            getOne: "GET /api/transactions/expenses/:id (protected)",
            update: "PUT /api/transactions/expenses/:id (protected)",
            delete: "DELETE /api/transactions/expenses/:id (protected)",
          },
          stats: "GET /api/transactions/stats (protected)",
        },
      },
    });
  });

  // API health check
  app.get("/api/health", (req, res) => {
    const mongoose = require("mongoose");
    res.json({
      success: true,
      message: "Server is healthy",
      timestamp: new Date().toISOString(),
      database:
        mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      uptime: process.uptime(),
    });
  });

  // 404 handler - MUST be after all other routes
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: `Route not found: ${req.originalUrl}`,
    });
  });

  // Error handler - MUST be after all other middleware
  app.use(errorHandler);

  // Server configuration
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(
      `✅ Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
    );
    console.log(`🌐 API available at http://localhost:${PORT}`);
    console.log(
      `📊 Database status: ${
        mongoose.connection.readyState === 1
          ? "✅ Connected"
          : "❌ Disconnected"
      }`
    );
    console.log("\n🔑 Available Endpoints:");
    console.log("  AUTH:");
    console.log("    POST /api/auth/register - Register new user");
    console.log("    POST /api/auth/login - Login user");
    console.log("    GET  /api/auth/me - Get user profile (protected)");
    console.log("\n  TRANSACTIONS (protected):");
    console.log("    GET    /api/transactions/incomes - Get all incomes");
    console.log("    POST   /api/transactions/incomes - Create income");
    console.log("    GET    /api/transactions/incomes/:id - Get single income");
    console.log("    PUT    /api/transactions/incomes/:id - Update income");
    console.log("    DELETE /api/transactions/incomes/:id - Delete income");
    console.log("    GET    /api/transactions/expenses - Get all expenses");
    console.log("    POST   /api/transactions/expenses - Create expense");
    console.log(
      "    GET    /api/transactions/expenses/:id - Get single expense"
    );
    console.log("    PUT    /api/transactions/expenses/:id - Update expense");
    console.log("    DELETE /api/transactions/expenses/:id - Delete expense");
    console.log(
      "    GET    /api/transactions/stats - Get dashboard statistics"
    );
  });
};

// Import mongoose inside the function
const mongoose = require("mongoose");

startServer();
