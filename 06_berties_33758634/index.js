const express = require('express');
const path = require('path');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const port = 8000; // Week 6 examples use 8000

// =========================
// VIEW ENGINE & STATIC
// =========================
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// =========================
// DATABASE CONNECTION POOL
// =========================
const db = mysql.createPool({
  host: 'localhost',
  user: 'berties_books_app',
  password: 'qwertyuiop',
  database: 'berties_books',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// make db available everywhere via global
global.db = db;

// =========================
// ROUTES
// =========================
const mainRouter = require('./routes/main');
const booksRouter = require('./routes/books');

app.use('/', mainRouter);
app.use('/books', booksRouter);

// =========================
// START SERVER
// =========================
app.listen(port, () => {
  console.log(`Berties Books (Week 6) running at http://localhost:${port}`);
});
