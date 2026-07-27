# Redux Toolkit — Learning Documentation

**Project:** The Daily Ledger (Expense Tracker)
**Challenge:** Mini Hackathon — Redux Toolkit Self-Learning Challenge

---

## 1. Introduction

Before this challenge I had built state with plain React `useState` and, for
bigger apps, `localStorage` (like in FinTrack Pro). Redux Toolkit (RTK) is the
official, recommended way to write Redux — a predictable state container for
JavaScript apps. Instead of state living inside individual components, it
lives in one central **store** that any component can read from or write to.

## 2. Why Redux Toolkit exists

Plain Redux worked, but it needed a lot of boilerplate: hand-written action
type constants, action creators, and reducers with manual `switch` statements
and manual immutability (spreading objects/arrays everywhere to avoid
mutating state directly). Redux Toolkit was introduced to fix that. It gives
you:

- `configureStore` — sets up the store, DevTools, and good default middleware
  in one call, instead of manually wiring `createStore` + `applyMiddleware`.
- `createSlice` — generates action creators and action types automatically
  from a single object of reducer functions, so you write far less code.
- Built-in **Immer** — inside a slice's reducers you can write code that
  *looks* like it's mutating state directly (`state.items.push(...)`),
  but Immer converts that into safe, immutable updates behind the scenes.

In short: same predictable Redux pattern, dramatically less boilerplate, and
sensible defaults baked in.

## 3. What problem does it solve?

As an app grows, passing data down through many layers of components ("prop
drilling") gets messy, and it becomes hard to know *where* a value comes from
or *what* is allowed to change it. Redux Toolkit solves this by:

- Giving every piece of shared state **one single source of truth** (the store).
- Making state changes explicit and traceable — every change happens through
  a dispatched **action**, which shows up in Redux DevTools, so you can see
  exactly what happened and when.
- Keeping "what changed" (reducers) separate from "who changed it"
  (components), which makes bugs much easier to track down.

## 4. Core Concepts (in my own words)

| Concept | What it actually is |
|---|---|
| **Store** | The single object that holds the entire app's shared state. Created with `configureStore`. There is only one store per app. |
| **Slice** | A "chunk" of the store dedicated to one feature (e.g. `expensesSlice` owns everything about expenses). Created with `createSlice({ name, initialState, reducers })`. |
| **Reducer** | A plain function inside a slice that says *how* state changes for a given action — e.g. `addExpense(state, action) { state.items.push(action.payload) }`. Reducers must never have side effects; they just compute the next state. |
| **Action** | A plain object like `{ type: "expenses/addExpense", payload: {...} }` describing *what happened*. `createSlice` auto-generates an action creator function (`addExpense(payload)`) for every reducer you write, so I never wrote a `type` string by hand. |
| **Dispatch** | The only way to trigger a state change. Calling `dispatch(addExpense(data))` sends that action to the store, which runs the matching reducer. |
| **useDispatch** | A hook from `react-redux` that gives a component access to the store's `dispatch` function. |
| **useSelector** | A hook that lets a component *read* a slice of state, e.g. `useSelector(selectTotal)`. The component automatically re-renders when that specific piece of state changes. |
| **Selector** | A small function like `(state) => state.expenses.items` that "selects" data out of the store. Writing these in the slice file means components never need to know the store's exact shape. |

## 5. Data Flow

```
User clicks "Record entry"
        │
        ▼
Component calls dispatch(addExpense(formData))
        │
        ▼
Action { type: "expenses/addExpense", payload: {...} } is sent to the store
        │
        ▼
Store runs the matching reducer inside expensesSlice
        │
        ▼
Reducer updates state (via Immer, looks like a direct mutation but is safe)
        │
        ▼
Store notifies all subscribed components
        │
        ▼
useSelector re-runs → components that use the changed data re-render
```

This is the same "unidirectional data flow" idea from plain Redux — data only
flows one way, which is what makes it predictable: a bug always traces back
to one specific dispatched action.

## 6. Folder Structure

I organized the project by **feature**, not by file type, since that's the
pattern RTK's own docs recommend ("feature folders" / ducks pattern):

```
expense-tracker-rtk/
├── src/
│   ├── app/
│   │   └── store.js              # configureStore + root reducer
│   ├── features/
│   │   └── expenses/
│   │       ├── expensesSlice.js  # slice: state, reducers, actions, selectors
│   │       ├── categories.js     # shared category list
│   │       ├── ExpenseForm.jsx   # Add + Update UI
│   │       ├── ExpenseList.jsx   # Display (list) UI
│   │       ├── ExpenseItem.jsx   # single row + Delete button
│   │       ├── ExpenseSummary.jsx# total/count display
│   │       └── CategoryFilter.jsx
│   ├── App.jsx
│   ├── main.jsx                  # wraps <App /> in <Provider store={store}>
│   └── index.css
├── DOCUMENTATION.md
└── package.json
```

## 7. Important Functions/APIs I used

- `configureStore({ reducer: { expenses: expensesReducer } })`
- `createSlice({ name, initialState, reducers })`
- `nanoid()` — RTK re-exports this from `@reduxjs/toolkit` to generate unique
  ids without adding a separate `uuid` dependency to the runtime code.
- A **`prepare` callback** inside `addExpense` — this lets the reducer accept
  a clean `{ title, amount, category, date }` object from the form, while the
  slice itself generates the `id` and defaults the date. This was new to me;
  I hadn't seen `reducer` + `prepare` split like that before.
- `useDispatch()`, `useSelector(selectorFn)`
- `state.items.push(...)`, `Object.assign(expense, changes)`,
  `state.items = state.items.filter(...)` — all of these *look* mutable, but
  because they're inside a `createSlice` reducer, Immer intercepts them and
  produces a new immutable state object automatically.

## 8. Real-world use cases

- E-commerce carts (add/remove/update quantity — almost identical shape to
  this expense tracker's CRUD).
- Authenticated user session/profile state shared across many pages.
- Dashboards with multiple independent slices (e.g. `usersSlice`,
  `ordersSlice`, `notificationsSlice`) all combined into one store.
- Multi-step forms/wizards where data entered on step 1 needs to be read on
  step 3, without prop-drilling through every step in between.

## 9. Challenges I faced

- Understanding *why* I could write `state.items.push(...)` inside a reducer
  when every plain-Redux tutorial says "never mutate state directly." The
  documentation clarified this is Immer working under the hood only inside
  `createSlice`/`createReducer` — outside a slice, direct mutation is still
  unsafe.
- Deciding what should live in Redux vs local `useState`. I kept
  "which expense is currently being edited" as local component state in
  `App.jsx` since it's transient UI state, not data the whole app needs —
  only the `expenses` list and the active `filter` went into the slice.
- Getting the `prepare` callback syntax right the first time — I initially
  wrote `addExpense(state, action)` as a single function and couldn't figure
  out how to auto-generate the `id`, until I found the `{ reducer, prepare }`
  object form in the docs.

## 10. Additional things I explored

- Redux DevTools — `configureStore` wires this up automatically with zero
  extra config, and it let me literally watch each action (`expenses/addExpense`,
  `expenses/deleteExpense`, ...) fire in real time with a full state diff.
- Memoized selectors (`createSelector`) — I didn't need one for this small
  app since my selectors are cheap, but I read that it's the recommended
  tool once a selector does expensive filtering/sorting on a large list.
- Immer's rules of thumb: either mutate the draft, *or* return a new state —
  never both in the same reducer.

---

*This documentation reflects my own understanding after working through the
official Redux Toolkit docs and building this project. Written for my own
future reference as much as for submission.*
