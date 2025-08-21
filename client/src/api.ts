import axios from "axios";
import { Transaction, Summary } from "./types";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend must run on port 5000
});

export const getTransactions = async (): Promise<Transaction[]> =>
  (await API.get("/transactions")).data;

export const addTransaction = async (tx: Transaction): Promise<Transaction> =>
  (await API.post("/transactions", tx)).data;

export const updateTransaction = async (tx: Transaction): Promise<Transaction> =>
  (await API.put(`/transactions/${tx.id}`, tx)).data;

export const deleteTransaction = async (id: string): Promise<{ message: string }> =>
  (await API.delete(`/transactions/${id}`)).data;

export const getSummary = async (month: string): Promise<Summary> =>
  (await API.get(`/transactions/summary/${month}`)).data;
