// import { render, screen } from "@testing-library/react";
// import Dashboard from "./components/Dashboard";
// import { Summary } from "./types";

// describe("Dashboard", () => {
//   it("renders summary correctly", () => {
//     const summary: Summary = {
//       month: "2025-08",
//       totalIncome: 5000,
//       totalExpenses: 2000,
//       balance: 3000,
//       breakdown: {
//         salary: 5000,
//         rent: 2000,
//       },
//     };

//     render(<Dashboard summary={summary} />);

//     expect(screen.getByText(/total income/i)).toBeInTheDocument();
//     expect(screen.getByText("5000")).toBeInTheDocument();
//     expect(screen.getByText("2000")).toBeInTheDocument();
//     expect(screen.getByText("3000")).toBeInTheDocument();
//   });
// });



import { render, screen } from "@testing-library/react";
import Dashboard from "./components/Dashboard";
import { Summary } from "./types";

describe("Dashboard", () => {
  it("renders summary correctly", () => {
    const summary: Summary = {
      month: "2025-08",
      totalIncome: 5000,
      totalExpenses: 2000,
      balance: 3000,
      breakdown: {
        salary: 5000,
        rent: 2000,
      },
    };

    // Wrap Dashboard in a fixed-size container
    render(
      <div style={{ width: 500, height: 300 }}>
        <Dashboard summary={summary} />
      </div>
    );

    expect(screen.getByText(/total income/i)).toBeInTheDocument();
    expect(screen.getByText("5000")).toBeInTheDocument();
    expect(screen.getByText("2000")).toBeInTheDocument();
    expect(screen.getByText("3000")).toBeInTheDocument();
  });
});
