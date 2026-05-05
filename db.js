const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // ✅ your MySQL username
    password: 'admin', // ✅ your MySQL password (empty if none)
    database: 'hotel_system' // ✅ your database name
});
