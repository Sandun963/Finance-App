const db = require('../config/db');

exports.getBudgets = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        b.id,
        b.user_id,
        b.category_id,
        b.amount,
        b.period,
        c.name as category_name,
        COALESCE((
          SELECT SUM(t.amount) 
          FROM transactions t
          WHERE t.category_id = b.category_id
            AND t.user_id = b.user_id
            AND t.type = 'expense'
            AND EXTRACT(MONTH FROM t.date) = EXTRACT(MONTH FROM CURRENT_DATE)
            AND EXTRACT(YEAR FROM t.date)  = EXTRACT(YEAR FROM CURRENT_DATE)
        ), 0) as spent
       FROM budgets b
       LEFT JOIN categories c ON b.category_id = c.id
       WHERE b.user_id = $1
       ORDER BY b.id DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Budget GET error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

exports.addBudget = async (req, res) => {
  try {
    const { category_id, amount, period } = req.body;
    if (!category_id || !amount)
      return res.status(400).json({ message: 'Category and amount are required' });

    const result = await db.query(
      `INSERT INTO budgets (user_id, category_id, amount, period)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [req.user.id, category_id, amount, period || 'monthly']
    ); // Insert a new budget into the database, associating it with the authenticated user, and returning the created budget on success

    const full = await db.query(
      `SELECT b.*, c.name as category_name, 0 as spent
       FROM budgets b 
       LEFT JOIN categories c ON b.category_id = c.id
       WHERE b.id = $1`,
      [result.rows[0].id]
    );
    res.status(201).json(full.rows[0]);
  } catch (err) {
    console.error('Budget POST error:', err.message);
    res.status(500).json({ message: err.message });
  }
}; // Endpoint to add a new budget, validating the input and returning the created budget with category name on success

exports.updateBudget = async (req, res) => {
  try {
    const { category_id, amount, period } = req.body;
    const result = await db.query(
      `UPDATE budgets SET category_id=$1, amount=$2, period=$3
       WHERE id=$4 AND user_id=$5 RETURNING *`,
      [category_id, amount, period || 'monthly', req.params.id, req.user.id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Budget not found' });

    const full = await db.query(
      `SELECT b.*, c.name as category_name, 0 as spent
       FROM budgets b 
       LEFT JOIN categories c ON b.category_id = c.id
       WHERE b.id = $1`,
      [result.rows[0].id]
    );
    res.json(full.rows[0]);
  } catch (err) {
    console.error('Budget PUT error:', err.message);
    res.status(500).json({ message: err.message });
  }
}; // Endpoint to update an existing budget, validating the input and returning the updated budget with category name on success, or a 404 error if the budget is not found

exports.deleteBudget = async (req, res) => {
  try {
    await db.query(
      'DELETE FROM budgets WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Budget deleted' });
  } catch (err) {
    console.error('Budget DELETE error:', err.message);
    res.status(500).json({ message: err.message });
  }
};