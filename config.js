const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',     // ✅ your MySQL host
    user: 'root',         // ✅ your MySQL username
    password: 'admin123',    // ✅ your MySQL password (empty if none)
    database: 'sapp'     // ✅ your database name
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err.stack);
    } else {
        console.log('Connected to MySQL database.');
    }
});

module.exports = db;