const express = require('express');
const axios = require('axios');
const public_users = express.Router();
const books = require('./booksdb.js');
const { isValid, users } = require('./auth_users.js');

// Task 6: Register new user
public_users.post('/register', (req, res) => {
  const { username } = req.body;
  const pw = req.body.pw;
  if (!username || !pw) {
    return res.status(404).json({ message: "Username and password required" });
  }
  if (!isValid(username)) {
    return res.status(404).json({ message: "User already exists" });
  }
  users.push({ username, pw });
  return res.status(200).json({ message: "User " + username + " registered successfully. Now you can login." });
});

// Task 1: Get the book list available in the shop
public_users.get('/', (req, res) => {
  return res.status(200).send(JSON.stringify(books, null, 4));
});

// Task 10: Get all books using an async callback function
public_users.get('/async', async (req, res) => {
  try {
    const response = await axios.get("http://localhost:5000/");
    return res.status(200).json(response.data);
  } catch (e) {
    return res.status(500).json({ message: "Error fetching books", error: e.message });
  }
});

// Task 2: Get the books based on ISBN
public_users.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) return res.status(200).json(books[isbn]);
  return res.status(404).json({ message: "Book with ISBN " + isbn + " not found" });
});

// Task 11: Search by ISBN using Promises
public_users.get('/promise/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    if (books[isbn]) resolve(books[isbn]);
    else reject("Book with ISBN " + isbn + " not found");
  }).then(book => res.status(200).json(book))
    .catch(err => res.status(404).json({ message: err }));
});

// Task 3: Get all books by the author
public_users.get('/author/:author', (req, res) => {
  const author = req.params.author;
  const result = {};
  for (const [isbn, book] of Object.entries(books)) {
    if (book.author === author) result[isbn] = book;
  }
  if (Object.keys(result).length === 0) return res.status(404).json({ message: "No books found by author " + author });
  return res.status(200).json(result);
});

// Task 12: Search by Author using Promise
public_users.get('/promise/author/:author', (req, res) => {
  const author = req.params.author;
  new Promise((resolve, reject) => {
    const result = {};
    for (const [isbn, book] of Object.entries(books)) {
      if (book.author === author) result[isbn] = book;
    }
    if (Object.keys(result).length > 0) resolve(result);
    else reject("No books found for author " + author);
  }).then(r => res.status(200).json(r))
    .catch(err => res.status(404).json({ message: err }));
});

// Task 4: Get all books based on title
public_users.get('/title/:title', (req, res) => {
  const title = req.params.title;
  const result = {};
  for (const [isbn, book] of Object.entries(books)) {
    if (book.title === title) result[isbn] = book;
  }
  if (Object.keys(result).length === 0) return res.status(404).json({ message: "No books found with title " + title });
  return res.status(200).json(result);
});

// Task 13: Search by title using Promise
public_users.get('/promise/title/:title', (req, res) => {
  const title = req.params.title;
  new Promise((resolve, reject) => {
    const result = {};
    for (const [isbn, book] of Object.entries(books)) {
      if (book.title === title) result[isbn] = book;
    }
    if (Object.keys(result).length > 0) resolve(result);
    else reject("No books found with title " + title);
  }).then(r => res.status(200).json(r))
    .catch(err => res.status(404).json({ message: err }));
});

// Task 5: Get a book review
public_users.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) return res.status(200).json(books[isbn].reviews);
  return res.status(404).json({ message: "Book with ISBN " + isbn + " not found" });
});

module.exports.general = public_users;
