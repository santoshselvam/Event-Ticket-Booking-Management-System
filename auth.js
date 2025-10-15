const db = require('./db');

async function createUser(username, email, password) {
  const query = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
  const values = [username, email, password];
  const result = await db.execute(query, values);
  return result;
}

async function loginUser(username, password) {
  const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
  const values = [username, password];
  const result = await db.execute(query, values);
  return result;
}

module.exports = { createUser, loginUser };
