const db = require('../config/db');

exports.getTransactions = async (req, res) => {
  try {
    const { type, category_id, from, to } = req.query;
    let query = `
      SELECT t.*, c.name as category_name 
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = $1
    `;
    const params = [req.user.id];
    let i = 2;

    if (type)        { query += ` AND t.type = $${i++}`;          params.push(type); }
    if (category_id) { query += ` AND t.category_id = $${i++}`;   params.push(category_id); }
    if (from)        { query += ` AND t.date >= $${i++}`;          params.push(from); }
    if (to)          { query += ` AND t.date <= $${i++}`;          params.push(to); }

    query += ' ORDER BY t.date DESC';

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addTransaction = async (req, res) => {
  try {
    const { title, amount, category_id, type, date, note } = req.body;
    if (!title || !amount || !type || !date)
      return res.status(400).json({ message: 'Title, amount, type and date are required' });

    const result = await db.query(
      `INSERT INTO transactions (user_id, category_id, title, amount, type, date, note)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [req.user.id, category_id || null, title, amount, type, date, note || null]
    );

    // fetch with category name
    const full = await db.query(
      `SELECT t.*, c.name as category_name FROM transactions t
       LEFT JOIN categories c ON t.category_id = c.id WHERE t.id = $1`,
      [result.rows[0].id]
    );
    res.status(201).json(full.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTransaction = async (req, res) => {
  try {
    const { title, amount, category_id, type, date, note } = req.body;
    const result = await db.query(
      `UPDATE transactions 
       SET title=$1, amount=$2, category_id=$3, type=$4, date=$5, note=$6
       WHERE id=$7 AND user_id=$8 RETURNING *`,
      [title, amount, category_id || null, type, date, note || null, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Transaction not found' }); 

    const full = await db.query(
      `SELECT t.*, c.name as category_name FROM transactions t
       LEFT JOIN categories c ON t.category_id = c.id WHERE t.id = $1`,
      [result.rows[0].id]
    );
    res.json(full.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    await db.query(
      'DELETE FROM transactions WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};