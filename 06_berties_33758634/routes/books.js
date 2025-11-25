const express = require('express');
const router = express.Router();

// Use the global db connection (from index.js)
const db = global.db;

// ==========================
// List all books
// ==========================
router.get('/list', (req, res, next) => {
  const sql = 'SELECT * FROM books';

  db.query(sql, (err, results) => {
    if (err) {
      return next(err);
    }
    res.render('list', { availableBooks: results });
  });
});

// ==========================
// Add book form
// ==========================
router.get('/addbook', (req, res) => {
  res.render('addbook');
});

// ==========================
// Handle book added
// ==========================
router.post('/bookadded', (req, res, next) => {
  const name = req.body.name;
  const price = req.body.price;

  const sql = 'INSERT INTO books (name, price) VALUES (?, ?)';
  const newRecord = [name, price];

  db.query(sql, newRecord, (err) => {
    if (err) {
      return next(err);
    }
    res.render('bookadded', { name, price });
  });
});

// ==========================
// Search form
// ==========================
router.get('/search', (req, res) => {
  res.render('search');
});

// ==========================
// Search results
// basic + advanced (LIKE %term%)
// ==========================
router.post('/search', (req, res, next) => {
  const keyword = req.body.keyword || '';
  const searchTerm = `%${keyword}%`;

  const sql = 'SELECT * FROM books WHERE name LIKE ?';

  db.query(sql, [searchTerm], (err, results) => {
    if (err) {
      return next(err);
    }
    res.render('searchresults', { keyword, results });
  });
});

// ==========================
// Bargain books (< £20)
// ==========================
router.get('/bargainbooks', (req, res, next) => {
  const sql = 'SELECT * FROM books WHERE price < 20';

  db.query(sql, (err, results) => {
    if (err) {
      return next(err);
    }
    res.render('bargainbooks', { books: results });
  });
});

module.exports = router;
