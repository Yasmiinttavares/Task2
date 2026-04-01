const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'receitas_user',
    password: '123456',
    database: 'receitas_db'
});

db.connect(err => {
    if (err) {
        console.error('Erro ao conectar no MySQL:', err);
    } else {
        console.log('MySQL conectado!');
    }
});

module.exports = db;