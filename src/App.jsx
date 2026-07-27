import { useState } from "react";
import ExpenseForm from "./features/expenses/ExpenseForm";
import ExpenseList from "./features/expenses/ExpenseList";
import ExpenseSummary from "./features/expenses/ExpenseSummary";
import CategoryFilter from "./features/expenses/CategoryFilter";

export default function App() {
  const [editingExpense, setEditingExpense] = useState(null);

  return (
    <div className="page">
      <div className="receipt">
        <header className="receipt__header">
          <p className="receipt__eyebrow">Redux Toolkit Mini Hackathon</p>
          <h1 className="receipt__title">The Daily Ledger</h1>
          <p className="receipt__subtitle">A hand-kept record of where the money went</p>
        </header>

        <ExpenseSummary />
        <CategoryFilter />

        <ExpenseForm
          editingExpense={editingExpense}
          onDoneEditing={() => setEditingExpense(null)}
        />

        <div className="receipt__perforation" aria-hidden="true" />

        <ExpenseList onEdit={setEditingExpense} />

        <footer className="receipt__footer">
          <p>*** end of ledger *** thank you for tracking responsibly ***</p>
        </footer>
      </div>
    </div>
  );
}
