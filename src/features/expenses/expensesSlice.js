import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    {
      id: nanoid(),
      title: "Groceries - BigBasket",
      amount: 1240,
      category: "Food",
      date: "2026-07-20",
    },
    {
      id: nanoid(),
      title: "Metro recharge",
      amount: 300,
      category: "Transport",
      date: "2026-07-22",
    },
    {
      id: nanoid(),
      title: "Netflix subscription",
      amount: 199,
      category: "Entertainment",
      date: "2026-07-24",
    },
  ],
  filter: "All",
};

const expensesSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    addExpense: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ title, amount, category, date }) {
        return {
          payload: {
            id: nanoid(),
            title,
            amount: Number(amount),
            category,
            date: date || new Date().toISOString().slice(0, 10),
          },
        };
      },
    },

    updateExpense(state, action) {
      const { id, changes } = action.payload;
      const expense = state.items.find((item) => item.id === id);
      if (expense) {
        Object.assign(expense, changes);
      }
    },

    deleteExpense(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { addExpense, updateExpense, deleteExpense, setFilter } =
  expensesSlice.actions;

export const selectAllExpenses = (state) => state.expenses.items;
export const selectFilter = (state) => state.expenses.filter;

export const selectVisibleExpenses = (state) => {
  const { items, filter } = state.expenses;
  if (filter === "All") return items;
  return items.filter((item) => item.category === filter);
};

export const selectTotal = (state) =>
  state.expenses.items.reduce((sum, item) => sum + item.amount, 0);

export default expensesSlice.reducer;
