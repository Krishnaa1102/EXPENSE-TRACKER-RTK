import { useDispatch } from "react-redux";
import { deleteExpense } from "./expensesSlice";

const CATEGORY_MARK = {
  Food: "🍽",
  Transport: "🚌",
  Shopping: "🛍",
  Bills: "🧾",
  Entertainment: "🎬",
  Other: "•",
};

export default function ExpenseItem({ expense, onEdit }) {
  const dispatch = useDispatch();

  const formattedDate = new Date(expense.date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });

  return (
    <li className="ledger-row">
      <span className="ledger-row__mark" aria-hidden="true">
        {CATEGORY_MARK[expense.category] || "•"}
      </span>

      <div className="ledger-row__main">
        <p className="ledger-row__title">{expense.title}</p>
        <p className="ledger-row__meta">
          {expense.category} &middot; {formattedDate}
        </p>
      </div>

      <span className="ledger-row__amount">
        ₹{expense.amount.toLocaleString("en-IN")}
      </span>

      <div className="ledger-row__actions">
        <button
          className="icon-btn"
          title="Edit entry"
          onClick={() => onEdit(expense)}
        >
          ✎
        </button>
        <button
          className="icon-btn icon-btn--danger"
          title="Delete entry"
          onClick={() => dispatch(deleteExpense(expense.id))}
        >
          ✕
        </button>
      </div>
    </li>
  );
}
