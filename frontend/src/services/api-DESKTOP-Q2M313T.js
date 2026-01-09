import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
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

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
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
};

export default api;
