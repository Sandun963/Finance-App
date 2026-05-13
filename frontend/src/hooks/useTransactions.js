import { useState, useEffect } from 'react';
import api from '../api/axios';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = async (filters = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filters).toString();
      const res = await api.get(`/transactions?${params}`);
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }; // Function to fetch transactions from the API with optional filters, updating the local state, with loading state management

  const addTransaction = async (data) => {
    const res = await api.post('/transactions', data);
    setTransactions(prev => [res.data, ...prev]);
  }; // Function to add a new transaction, updating the local state with the newly created transaction

  const updateTransaction = async (id, data) => {
    const res = await api.put(`/transactions/${id}`, data);
    setTransactions(prev => prev.map(t => t.id === id ? res.data : t));
  }; // Function to update an existing transaction, updating the local state with the modified transaction

  const deleteTransaction = async (id) => {
    await api.delete(`/transactions/${id}`);
    setTransactions(prev => prev.filter(t => t.id !== id));
  }; // Function to delete a transaction, updating the local state by filtering it out

  useEffect(() => { fetchTransactions(); }, []);

  return { transactions, loading, fetchTransactions, addTransaction, updateTransaction, deleteTransaction };
}