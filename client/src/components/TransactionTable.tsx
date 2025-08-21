import React from "react";
import { Transaction } from "../types";

interface Props {
  transactions: Transaction[];
  onEdit(tx: Transaction): void;
  onDelete(id: string): Promise<void>;
  filterText: string;
  setFilterText(s: string): void;
}

const TransactionTable: React.FC<Props> = ({
  transactions, onEdit, onDelete, filterText, setFilterText
}) => {
  const filtered = transactions.filter(t =>
    `${t.type} ${t.category}`.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="card p-3 shadow mt-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5>Transactions</h5>
        <input
          className="form-control" style={{ maxWidth: 260 }}
          placeholder="Filter by type/category..."
          value={filterText} onChange={e => setFilterText(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Type</th><th>Category</th><th>Amount</th><th>Date</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(tx => (
              <tr key={tx.id}>
                <td className={tx.type === "income" ? "text-success" : "text-danger"}>{tx.type}</td>
                <td>{tx.category}</td>
                <td>{tx.amount}</td>
                <td>{tx.date}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(tx)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => tx.id && onDelete(tx.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="text-center text-muted">No transactions found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
