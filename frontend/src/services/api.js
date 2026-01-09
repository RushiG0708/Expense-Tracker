import axios from "axios";

// Create axios instance with base URL
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login if unauthorized
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  register: (userData) => api.post("/auth/register", userData),
  login: (credentials) => api.post("/auth/login", credentials),
  getMe: () => api.get("/auth/me"),
};

// Transaction services
export const transactionService = {
  // Income
  getIncomes: (params) => api.get("/transactions/incomes", { params }),
  getIncome: (id) => api.get(`/transactions/incomes/${id}`),
  createIncome: (data) => api.post("/transactions/incomes", data),
  updateIncome: (id, data) => api.put(`/transactions/incomes/${id}`, data),
  deleteIncome: (id) => api.delete(`/transactions/incomes/${id}`),

  // Expense
  getExpenses: (params) => api.get("/transactions/expenses", { params }),
  getExpense: (id) => api.get(`/transactions/expenses/${id}`),
  createExpense: (data) => api.post("/transactions/expenses", data),
  updateExpense: (id, data) => api.put(`/transactions/expenses/${id}`, data),
  deleteExpense: (id) => api.delete(`/transactions/expenses/${id}`),

  // Stats
  getStats: () => api.get("/transactions/stats"),

  // Analytics - ADD THIS NEW METHOD
  getAnalytics: (params) => api.get("/transactions/analytics", { params }),
};

export default api;
