import { useState, useEffect } from 'react';
import api from '../api/axios';

export function useCategories() {
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addCategory = async (data) => {
    const res = await api.post('/categories', data);
    setCategories(prev => [...prev, res.data]);
  }; // Function to add a new category, updating the local state with the newly created category

  const updateCategory = async (id, data) => {
    const res = await api.put(`/categories/${id}`, data);
    setCategories(prev => prev.map(c => c.id === id ? res.data : c));
  }; // Function to update an existing category, updating the local state with the modified category

  const deleteCategory = async (id) => {
    await api.delete(`/categories/${id}`);
    setCategories(prev => prev.filter(c => c.id !== id));
  }; // Function to delete a category, updating the local state by filtering it out

  useEffect(() => { fetchCategories(); }, []);

  return { categories, fetchCategories, addCategory, updateCategory, deleteCategory };
}