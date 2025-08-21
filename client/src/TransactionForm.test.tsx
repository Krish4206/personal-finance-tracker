// import { render, fireEvent, screen } from "@testing-library/react";
// import TransactionForm from "./components/TransactionForm";

// test("renders form and adds a transaction", async () => {
//   const mockAdd = jest.fn().mockResolvedValue(undefined);
//   const mockUpdate = jest.fn().mockResolvedValue(undefined);
//   const mockCancel = jest.fn();

//   render(
//     <TransactionForm
//       onAdd={mockAdd}
//       onUpdate={mockUpdate}
//       editing={null}
//       onCancelEdit={mockCancel}
//     />
//   );

//   // Fill form
//   fireEvent.change(screen.getByPlaceholderText("Category"), {
//     target: { value: "Food" },
//   });
//   fireEvent.change(screen.getByPlaceholderText("Amount"), {
//     target: { value: "200" },
//   });
//   fireEvent.change(screen.getByTestId("date-input"), {
//     target: { value: "2025-08-18" },
//   });

//   // Submit
//   fireEvent.click(screen.getByText("Add"));

//   // Verify callback
//   expect(mockAdd).toHaveBeenCalledTimes(1);
//   expect(mockAdd).toHaveBeenCalledWith(
//     expect.objectContaining({
//       category: "Food",
//       amount: 200,
//       date: "2025-08-18",
//     })
//   );
// });







import { render, fireEvent, screen, act } from "@testing-library/react";
import TransactionForm from "./components/TransactionForm";

test("renders form and adds a transaction", async () => {
  const mockAdd = jest.fn().mockResolvedValue(undefined);
  const mockUpdate = jest.fn().mockResolvedValue(undefined);
  const mockCancel = jest.fn();

  render(
    <TransactionForm
      onAdd={mockAdd}
      onUpdate={mockUpdate}
      editing={null}
      onCancelEdit={mockCancel}
    />
  );

  // Fill form inside act
  await act(async () => {
    fireEvent.change(screen.getByPlaceholderText("Category"), {
      target: { value: "Food" },
    });
    fireEvent.change(screen.getByPlaceholderText("Amount"), {
      target: { value: "200" },
    });
    fireEvent.change(screen.getByTestId("date-input"), {
      target: { value: "2025-08-18" },
    });

    fireEvent.click(screen.getByText("Add"));
  });

  // Verify callback
  expect(mockAdd).toHaveBeenCalledTimes(1);
  expect(mockAdd).toHaveBeenCalledWith(
    expect.objectContaining({
      category: "Food",
      amount: 200,
      date: "2025-08-18",
    })
  );
});
