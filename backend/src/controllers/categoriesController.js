const db = require('../config/db');

exports.getCategories = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM categories WHERE user_id = $1 ORDER BY type, name',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; // Endpoint to retrieve all categories for the authenticated user, ordered by type and name, returning the list of categories on success

exports.addCategory = async (req, res) => {
  try {
    const { name, type } = req.body;
    if (!name || !type) return res.status(400).json({ message: 'Name and type required' });
    const result = await db.query(
      'INSERT INTO categories (user_id, name, type) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, name, type]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; // Endpoint to add a new category for the authenticated user, validating the input and returning the created category on success

exports.updateCategory = async (req, res) => {
  try {
    const { name, type } = req.body;
    const result = await db.query(
      'UPDATE categories SET name=$1, type=$2 WHERE id=$3 AND user_id=$4 RETURNING *',
      [name, type, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Category not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};  // Endpoint to update an existing category for the authenticated user, validating the input and returning the updated category on success, or a 404 error if the category is not found

exports.deleteCategory = async (req, res) => {
  try {
    await db.query(
      'DELETE FROM categories WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; // Endpoint to delete a category for the authenticated user, returning a success message on completion, or an error message on failure