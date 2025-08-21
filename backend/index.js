import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory storage
let transactions = [];

// Routes
app.get("/api/transactions", (req, res) => {
  res.json(transactions);
});

app.post("/api/transactions", (req, res) => {
  const tx = { id: uuidv4(), ...req.body };
  transactions.push(tx);
  res.status(201).json(tx);
});

app.put("/api/transactions/:id", (req, res) => {
  const { id } = req.params;
  const index = transactions.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Not found" });
  transactions[index] = { ...transactions[index], ...req.body };
  res.json(transactions[index]);
});

app.delete("/api/transactions/:id", (req, res) => {
  const { id } = req.params;
  transactions = transactions.filter(t => t.id !== id);
  res.json({ message: "Deleted" });
});

// Summary endpoint
app.get("/api/transactions/summary/:month", (req, res) => {
  const { month } = req.params; // format YYYY-MM
  const monthTx = transactions.filter(t => t.date.startsWith(month));
  const totalIncome = monthTx.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const totalExpenses = monthTx.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const breakdown = {};
  monthTx.forEach(t => {
    breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
  });

  res.json({
    month,
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    breakdown,
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

export default app;
