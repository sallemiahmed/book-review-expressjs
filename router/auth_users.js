const express = require('express');
const jwt = require('jsonwebtoken');
const regd_users = express.Router();

let users = [];

const isValid = (username) => {
  return users.filter(u => u.username === username).length === 0;
};

const authenticatedUser = (username, pw) => {
  return users.filter(u => u.username === username && u.pw === pw).length > 0;
};

regd_users.post('/login', (req, res) => {
  const { username } = req.body;
  const pw = req.body.pw;
  if (!username || !pw) {
    return res.status(404).json({ message: "Error: username and password required" });
  }
  if (authenticatedUser(username, pw)) {
    const accessToken = jwt.sign({ data: pw }, 'access', { expiresIn: 60 * 60 });
    req.session.authorization = { accessToken, username };
    return res.status(200).json({ message: "User successfully logged in", username });
  } else {
    return res.status(208).json({ message: "Invalid login. Check credentials." });
  }
});

regd_users.put('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review;
  const username = req.session.authorization ? req.session.authorization.username : null;
  const books = require('./booksdb.js');
  if (!books[isbn]) return res.status(404).json({ message: "ISBN not found" });
  books[isbn].reviews[username] = review;
  return res.status(200).json({ message: "Review for book with ISBN " + isbn + " added/updated", reviews: books[isbn].reviews });
});

regd_users.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session.authorization ? req.session.authorization.username : null;
  const books = require('./booksdb.js');
  if (!books[isbn]) return res.status(404).json({ message: "ISBN not found" });
  if (books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    return res.status(200).json({ message: "Review for ISBN " + isbn + " by " + username + " deleted", reviews: books[isbn].reviews });
  }
  return res.status(404).json({ message: "No review by this user to delete" });
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
