import { useState, useEffect } from 'react';
import api from '../api/axios';

export function useBudgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const res = await api.get('/budgets');
      setBudgets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }; // Function to fetch budgets from the API and update the local state, with loading state management

  const addBudget = async (data) => {
    const res = await api.post('/budgets', data);
    setBudgets(prev => [...prev, res.data]);
  }; // Function to add a new budget, updating the local state with the newly created budget

  const updateBudget = async (id, data) => {
    const res = await api.put(`/budgets/${id}`, data);
    setBudgets(prev => prev.map(b => b.id === id ? res.data : b));
  }; // Function to update an existing budget, updating the local state with the modified budget

  const deleteBudget = async (id) => {
    await api.delete(`/budgets/${id}`);
    setBudgets(prev => prev.filter(b => b.id !== id));
  }; // Function to delete a budget, updating the local state by filtering it out

  useEffect(() => { fetchBudgets(); }, []);

  return { budgets, loading, fetchBudgets, addBudget, updateBudget, deleteBudget };
}