// models/User.js
const db = require('../index.js');

class User {
  static async findByEmail(email) {
    const { rows } = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return rows[0]; // First matching user
  }
}

module.exports = User;
