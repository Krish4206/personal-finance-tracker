import React, { useEffect, useState } from "react";
import { Transaction } from "../types";

interface Props {
  onAdd(tx: Transaction): Promise<void>;
  onUpdate(tx: Transaction): Promise<void>;
  editing: Transaction | null;
  onCancelEdit(): void;
}

const empty: Transaction = {
  type: "income",
  category: "",
  amount: 0,
  date: "",
};

const TransactionForm: React.FC<Props> = ({
  onAdd,
  onUpdate,
  editing,
  onCancelEdit,
}) => {
  const [form, setForm] = useState<Transaction>(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(editing ?? empty);
  }, [editing]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "amount" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.category || !form.amount || !form.date) {
      setError("Please fill category, amount and date.");
      return;
    }
    if (editing?.id) {
      await onUpdate({ ...form, id: editing.id });
    } else {
      await onAdd(form);
    }
    setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow">
      <h5>{editing ? "Edit Transaction" : "Add Transaction"}</h5>

      <select
        className="form-control mb-2"
        name="type"
        value={form.type}
        onChange={handleChange}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        className="form-control mb-2"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />

      <input
        className="form-control mb-2"
        type="number"
        name="amount"
        placeholder="Amount"
        value={form.amount || ""}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        data-testid="date-input"   // ✅ added for test
      />

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <div className="d-flex gap-2">
        <button className="btn btn-primary w-100" type="submit">
          {editing ? "Update" : "Add"}
        </button>
        {editing && (
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TransactionForm;
