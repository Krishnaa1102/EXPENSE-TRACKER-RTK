import { useSelector } from "react-redux";
import { selectTotal, selectAllExpenses } from "./expensesSlice";

export default function ExpenseSummary() {
  const total = useSelector(selectTotal);
  const count = useSelector(selectAllExpenses).length;

  return (
    <div className="summary-strip">
      <div>
        <span className="summary-strip__label">Entries</span>
        <span className="summary-strip__value">{count}</span>
      </div>
      <div className="summary-strip__divider" aria-hidden="true" />
      <div>
        <span className="summary-strip__label">Total spent</span>
        <span className="summary-strip__value summary-strip__value--total">
          ₹{total.toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  );
}
