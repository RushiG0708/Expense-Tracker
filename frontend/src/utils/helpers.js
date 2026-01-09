// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Format date for input field
export const formatDateForInput = (dateString) => {
  const date = new Date(dateString);
  return date.toISOString().split("T")[0];
};

// Get category color
export const getCategoryColor = (category) => {
  const colorMap = {
    // Income categories
    Salary: "bg-green-100 text-green-800",
    Freelance: "bg-blue-100 text-blue-800",
    Investment: "bg-purple-100 text-purple-800",
    Business: "bg-indigo-100 text-indigo-800",
    Gift: "bg-pink-100 text-pink-800",
    Loan: "bg-yellow-100 text-yellow-800",
    Other: "bg-gray-100 text-gray-800",

    // Expense categories
    Food: "bg-red-100 text-red-800",
    Transportation: "bg-orange-100 text-orange-800",
    Rent: "bg-amber-100 text-amber-800",
    Utilities: "bg-cyan-100 text-cyan-800",
    Entertainment: "bg-fuchsia-100 text-fuchsia-800",
    Healthcare: "bg-rose-100 text-rose-800",
    Education: "bg-violet-100 text-violet-800",
    Shopping: "bg-sky-100 text-sky-800",
    Travel: "bg-emerald-100 text-emerald-800",
  };

  return colorMap[category] || "bg-gray-100 text-gray-800";
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
