import React from "react";
import { Summary } from "../types";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const Dashboard: React.FC<{ summary: Summary | null }> = ({ summary }) => {
  if (!summary) return <div className="card p-3 shadow">No summary available.</div>;

  const data = Object.entries(summary.breakdown).map(([category, amount]) => ({ category, amount }));

  return (
    <div className="card p-3 shadow">
      <h5>Summary for {summary.month}</h5>
      <p><b>Total Income:</b> {summary.totalIncome}</p>
      <p><b>Total Expenses:</b> {summary.totalExpenses}</p>
      <p><b>Balance:</b> {summary.balance}</p>

      <div style={{ width: "100%", height: 240 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#20c997" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
