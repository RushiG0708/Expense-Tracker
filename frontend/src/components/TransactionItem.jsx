import { Edit2, Trash2 } from "lucide-react";
import { formatCurrency, formatDate, getCategoryColor } from "../utils/helpers";

const TransactionItem = ({
  transaction,
  type,
  onEdit,
  onDelete,
  loading = false,
}) => {
  const isIncome = type === "income";
  const amountColor = isIncome ? "text-success-600" : "text-danger-600";
  const amountSign = isIncome ? "+" : "-";

  return (
    <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
      <div className="flex items-center gap-4 flex-1">
        {/* Category Icon */}
        <div
          className={`h-10 w-10 rounded-full flex items-center justify-center ${getCategoryColor(
            transaction.category,
            type
          )}`}
        >
          <span className="font-medium text-sm">
            {transaction.category.charAt(0)}
          </span>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">
            {transaction.title}
          </h3>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-sm text-gray-500">
              {formatDate(transaction.date)}
            </span>
            <span
              className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(
                transaction.category,
                type
              )}`}
            >
              {transaction.category}
            </span>
          </div>
          {transaction.description && (
            <p className="text-sm text-gray-600 mt-1 truncate">
              {transaction.description}
            </p>
          )}
        </div>
      </div>

      {/* Amount and Actions */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className={`font-bold ${amountColor}`}>
            {amountSign}
            {formatCurrency(transaction.amount)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(transaction)}
            disabled={loading}
            className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(transaction._id)}
            disabled={loading}
            className="p-2 text-gray-500 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
