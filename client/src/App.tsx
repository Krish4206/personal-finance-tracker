import React, { useEffect, useMemo, useState } from "react";
import { addTransaction, deleteTransaction, getSummary, getTransactions, updateTransaction } from "./api";
import TransactionForm from "./components/TransactionForm";
import TransactionTable from "./components/TransactionTable";
import Dashboard from "./components/Dashboard";
import { Transaction, Summary } from "./types";

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [filterText, setFilterText] = useState("");
  const [month, setMonth] = useState<string>(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    getTransactions().then(setTransactions).catch(() => setTransactions([]));
  }, []);

  useEffect(() => {
    getSummary(month).then(setSummary).catch(() => setSummary(null));
  }, [month, transactions]);

  const handleAdd = async (tx: Transaction) => {
    const saved = await addTransaction(tx);
    setTransactions(prev => [...prev, saved]);
  };

  const handleUpdate = async (tx: Transaction) => {
    const saved = await updateTransaction(tx);
    setTransactions(prev => prev.map(t => (t.id === saved.id ? saved : t)));
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    await deleteTransaction(id);
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const monthLabel = useMemo(() => month, [month]);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">💰 Personal Finance Tracker</h1>

      <div className="row g-4">
        <div className="col-md-6">
          <TransactionForm editing={editing} onAdd={handleAdd} onUpdate={handleUpdate} onCancelEdit={() => setEditing(null)} />
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow mb-3">
            <label className="form-label">Select Month</label>
            <input type="month" className="form-control" value={month} onChange={e => setMonth(e.target.value)} />
            <small className="text-muted">Showing summary for {monthLabel}</small>
          </div>
          <Dashboard summary={summary} />
        </div>
      </div>

      <TransactionTable transactions={transactions} onEdit={setEditing} onDelete={handleDelete} filterText={filterText} setFilterText={setFilterText} />
    </div>
  );
};

export default App;
