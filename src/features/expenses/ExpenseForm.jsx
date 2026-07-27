import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addExpense, updateExpense } from "./expensesSlice";
import { CATEGORIES } from "./categories";

const emptyForm = {
  title: "",
  amount: "",
  category: CATEGORIES[0],
  date: new Date().toISOString().slice(0, 10),
};

export default function ExpenseForm({ editingExpense, onDoneEditing }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) return;

    if (editingExpense) {
      dispatch(
        updateExpense({
          id: editingExpense.id,
          changes: { ...form, amount: Number(form.amount) },
        })
      );
      onDoneEditing();
    } else {
      dispatch(addExpense(form));
    }
    setForm(emptyForm);
  };

  return (
    <form className="ledger-form" onSubmit={handleSubmit}>
      <div className="ledger-form__row">
        <label className="ledger-field">
          <span>Description</span>
          <input
            name="title"
            type="text"
            placeholder="e.g. Coffee with team"
            value={form.title}
            onChange={handleChange}
            required
          />
        </label>

        <label className="ledger-field ledger-field--amount">
          <span>Amount (₹)</span>
          <input
            name="amount"
            type="number"
            min="1"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div className="ledger-form__row">
        <label className="ledger-field">
          <span>Category</span>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="ledger-field">
          <span>Date</span>
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </label>
      </div>

      <div className="ledger-form__actions">
        <button type="submit" className="btn btn--stamp">
          {editingExpense ? "Update entry" : "Record entry"}
        </button>
        {editingExpense && (
          <button type="button" className="btn btn--ghost" onClick={onDoneEditing}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
