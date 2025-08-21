import request from "supertest";
import app from "../index.js";   // our Express app

describe("Transactions API", () => {
  let transactionId;

  it("should return empty transactions initially", async () => {
    const res = await request(app).get("/api/transactions");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("should add a new transaction", async () => {
    const tx = {
      type: "income",
      category: "Salary",
      amount: 50000,
      date: "2025-08-18",
    };
    const res = await request(app).post("/api/transactions").send(tx);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.category).toBe("Salary");

    transactionId = res.body.id; // save ID for later tests
  });

  it("should update a transaction", async () => {
    const res = await request(app)
      .put(`/api/transactions/${transactionId}`)
      .send({ category: "Updated Salary", amount: 60000 });

    expect(res.statusCode).toBe(200);
    expect(res.body.category).toBe("Updated Salary");
    expect(res.body.amount).toBe(60000);
  });

  it("should get monthly summary", async () => {
    const res = await request(app).get("/api/transactions/summary/2025-08");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("totalIncome");
    expect(res.body.totalIncome).toBeGreaterThan(0);
    expect(res.body).toHaveProperty("balance");
  });

  it("should delete a transaction", async () => {
    const res = await request(app).delete(`/api/transactions/${transactionId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: "Deleted" });
  });

  it("should return empty after delete", async () => {
    const res = await request(app).get("/api/transactions");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });
});
