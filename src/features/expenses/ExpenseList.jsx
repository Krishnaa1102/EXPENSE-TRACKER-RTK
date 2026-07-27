import { useSelector } from "react-redux";
import { selectVisibleExpenses } from "./expensesSlice";
import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ onEdit }) {
  const expenses = useSelector(selectVisibleExpenses);

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p>No entries here yet.</p>
        <p className="empty-state__sub">Record one above to start the ledger.</p>
      </div>
    );
  }

  return (
    <ul className="ledger-list">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} onEdit={onEdit} />
      ))}
    </ul>
  );
}
