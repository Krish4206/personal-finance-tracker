import { render, screen } from "@testing-library/react";
import TransactionTable from "./components/TransactionTable";
import { Transaction } from "./types";

describe("TransactionTable", () => {
  it("renders transactions correctly", () => {
    const transactions: Transaction[] = [
      { id: "1", type: "income", category: "Salary", amount: 5000, date: "2025-08-01" },
      { id: "2", type: "expense", category: "Food", amount: 200, date: "2025-08-02" },
    ];

    render(
      <TransactionTable
        transactions={transactions}
        onEdit={jest.fn()}  
        onDelete={async (id: string) => {}} // make sure it's async to match Promise<void>
        filterText=""
        setFilterText={() => {}}
      />
    );

    expect(screen.getByText(/salary/i)).toBeInTheDocument();
    expect(screen.getByText(/food/i)).toBeInTheDocument();
    expect(screen.getByText("5000")).toBeInTheDocument();
    expect(screen.getByText("200")).toBeInTheDocument();
  });
});
