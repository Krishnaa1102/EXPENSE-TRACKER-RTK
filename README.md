# The Daily Ledger — Redux Toolkit Expense Tracker

A small receipt/ledger-themed expense tracker built with **React + Redux Toolkit**
for the Redux Toolkit Mini Hackathon.

## Features

- ➕ Add an expense (title, amount, category, date)
- ✏️ Update/edit an existing expense
- 🗑 Delete an expense
- 📋 Display all expenses, with a running total and entry count
- 🔎 Filter the list by category

## Tech

- React 19 + Vite
- Redux Toolkit (`configureStore`, `createSlice`, `prepare` callbacks)
- react-redux (`useSelector`, `useDispatch`)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
```

## Project structure

See `DOCUMENTATION.md` for a full write-up of the Redux Toolkit concepts,
data flow, and folder structure used in this project.

## Deploying

This is a static Vite build, so it deploys directly to Vercel/Netlify/GitHub
Pages with zero config — just point the platform at this repo and use the
default build command (`npm run build`) and output directory (`dist`).
