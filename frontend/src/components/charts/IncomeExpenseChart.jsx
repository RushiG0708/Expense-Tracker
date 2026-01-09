import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const IncomeExpenseChart = ({ data }) => {
  // Format data for chart
  const chartData = data.map((item) => ({
    name: item.month,
    Income: item.income,
    Expenses: item.expenses,
    Balance: item.balance,
  }));

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Monthly Income vs Expenses
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#666" fontSize={12} />
            <YAxis
              stroke="#666"
              fontSize={12}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              formatter={(value) => [`$${value}`, "Amount"]}
              labelFormatter={(label) => `Month: ${label}`}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
            <Legend />
            <Bar
              dataKey="Income"
              fill="#10b981"
              radius={[4, 4, 0, 0]}
              name="Total Income"
            />
            <Bar
              dataKey="Expenses"
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
              name="Total Expenses"
            />
            <Bar
              dataKey="Balance"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
              name="Net Balance"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-gray-500 mt-4 text-center">
        Shows monthly comparison of income, expenses, and net balance
      </p>
    </div>
  );
};

export default IncomeExpenseChart;
