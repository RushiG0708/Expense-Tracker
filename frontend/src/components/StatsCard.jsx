import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { formatCurrency } from "../utils/helpers";

const StatsCard = ({ title, amount, type, change, period = "this month" }) => {
  const getConfig = () => {
    switch (type) {
      case "income":
        return {
          icon: TrendingUp,
          iconColor: "text-success-600",
          bgColor: "bg-success-50",
          textColor: "text-success-600",
        };
      case "expense":
        return {
          icon: TrendingDown,
          iconColor: "text-danger-600",
          bgColor: "bg-danger-50",
          textColor: "text-danger-600",
        };
      case "balance":
        return {
          icon: DollarSign,
          iconColor: "text-primary-600",
          bgColor: "bg-primary-50",
          textColor: "text-primary-600",
        };
      default:
        return {
          icon: DollarSign,
          iconColor: "text-gray-600",
          bgColor: "bg-gray-50",
          textColor: "text-gray-600",
        };
    }
  };

  const { icon: Icon, iconColor, bgColor, textColor } = getConfig();

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`mt-2 text-3xl font-bold ${textColor}`}>
            {formatCurrency(amount)}
          </p>
          <p className="text-sm text-gray-500 mt-1">{period}</p>
        </div>
        <div
          className={`h-12 w-12 rounded-lg ${bgColor} flex items-center justify-center`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>

      {change !== undefined && (
        <div className="mt-4 flex items-center">
          <span
            className={`text-sm font-medium ${
              change >= 0 ? "text-success-600" : "text-danger-600"
            }`}
          >
            {change >= 0 ? "+" : ""}
            {change}%
          </span>
          <span className="text-sm text-gray-500 ml-2">from last month</span>
        </div>
      )}
    </div>
  );
};

export default StatsCard;
