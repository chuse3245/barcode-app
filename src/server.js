// server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Chuse@09', // your password
  database: 'egg_tanzania',
});
// GET /items/:code
app.get('/items/:code', (req, res) => {
  const code = req.params.code;
  db.query('SELECT * FROM office_items WHERE asset_code = ?', [code], (err, results) => {
    if (err || results.length === 0) return res.status(404).send({ error: 'Not found' });
    res.send(results[0]);
  });
});

app.post('/items', (req, res) => {
  const { item_name, category, location, purchase_date, status } = req.body;
  const prefix = category.substring(0, 3).toUpperCase(); // e.g., "FUR"

  // Find how many items already exist with same prefix
  const countQuery = 'SELECT COUNT(*) as count FROM office_items WHERE asset_code LIKE ?';
  db.query(countQuery, [`EGG-${prefix}%`], (err, results) => {
    if (err) return res.status(500).send(err);

    const count = results[0].count + 1;
    const paddedNumber = String(count).padStart(3, '0'); // e.g., 001, 002
    const asset_code = `EGG-${prefix}${paddedNumber}`;

    const insertQuery = 'INSERT INTO office_items (asset_code, item_name, category, location, purchase_date, status) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(insertQuery, [asset_code, item_name, category, location, purchase_date, status], (err2, result) => {
      if (err2) return res.status(500).send(err2);
      res.send({ message: 'Item added', asset_code });
    });
  });
});


app.listen(5000, () => console.log('Server running on port 5000'));
