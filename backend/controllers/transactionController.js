const { v4: uuidv4 } = require("uuid");
const { readDB, writeDB } = require("../models/transactionModel");

// ➕ Add Transaction
const addTransaction = (req, res) => {
  const { type, category, amount, date } = req.body;
  if (!type || !category || !amount || !date) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const db = readDB();
  const newTransaction = { id: uuidv4(), type, category, amount, date };
  db.transactions.push(newTransaction);
  writeDB(db);

  res.status(201).json(newTransaction);
};

// ✏️ Update Transaction
const updateTransaction = (req, res) => {
  const { id } = req.params;
  const { type, category, amount, date } = req.body;

  const db = readDB();
  const index = db.transactions.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  db.transactions[index] = { id, type, category, amount, date };
  writeDB(db);

  res.json(db.transactions[index]);
};

// ❌ Delete Transaction
const deleteTransaction = (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const filtered = db.transactions.filter((t) => t.id !== id);

  if (filtered.length === db.transactions.length) {
    return res.status(404).json({ error: "Not found" });
  }

  writeDB({ transactions: filtered });
  res.json({ message: "Deleted successfully" });
};

// 📊 Monthly Summary
const getSummary = (req, res) => {
  const { month } = req.params; // format: YYYY-MM
  const db = readDB();
  const filtered = db.transactions.filter((t) => t.date.startsWith(month));

  const income = filtered
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expenses = filtered
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const categories = {};
  filtered.forEach((t) => {
    categories[t.category] = (categories[t.category] || 0) + Number(t.amount);
  });

  res.json({
    month,
    totalIncome: income,
    totalExpenses: expenses,
    balance: income - expenses,
    breakdown: categories,
  });
};

module.exports = {
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
};
