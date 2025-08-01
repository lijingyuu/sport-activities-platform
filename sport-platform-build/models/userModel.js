const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(process.env.DB_PATH);

const createUser = (user, callback) => {
    const { username, email, password } = user;
    const sql = 'INSERT INTO users (username, email, password) VALUES (?,?,?)';
    db.run(sql, [username, email, password], function (err) {
        if (err) {
            return callback(err, null);
        }
        callback(null, this.lastID);
    });
};

const getUserByEmail = (email, callback) => {
    const sql = 'SELECT * FROM users WHERE email =?';
    db.get(sql, [email], (err, row) => {
        if (err) {
            return callback(err, null);
        }
        callback(null, row);
    });
};

module.exports = {
    createUser,
    getUserByEmail
};
