const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h2>Login</h2>
        <form method="POST" action="/login">
            Login: <input name="login"><br>
            Senha: <input type="password" name="senha"><br>
            <button>Entrar</button>
        </form>
    `);
});

app.post('/login', (req, res) => {
    const { login, senha } = req.body;

    db.query(
        'SELECT * FROM usuario WHERE login=? AND senha=?',
        [login, senha],
        (err, result) => {
            if (result.length > 0) {
                res.redirect('/receitas');
            } else {
                res.send('Login inválido');
            }
        }
    );
});

app.get('/receitas', (req, res) => {
    db.query('SELECT * FROM receita', (err, result) => {
        let html = '<h2>Receitas</h2><ul>';

        result.forEach(r => {
            html += `<li>${r.nome} - ${r.tipo_receita} - R$${r.custo}</li>`;
        });

        html += '</ul>';
        res.send(html);
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Rodando na porta 3000');
});