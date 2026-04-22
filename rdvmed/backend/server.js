
nst express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./database.db');

// Création table
db.run(`
CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT,
    date TEXT
)
`);

// Ajouter RDV
app.post('/api/appointments', (req, res) => {
    const { name, phone, date } = req.body;

    db.run(
        `INSERT INTO appointments (name, phone, date) VALUES (?, ?, ?)`,
        [name, phone, date],
        function (err) {
            if (err) return res.status(500).send(err);

            res.send({ success: true, id: this.lastID });
        }
    );
});

// Lister RDV
app.get('/api/appointments', (req, res) => {
    db.all(`SELECT * FROM appointments`, [], (err, rows) => {
        if (err) return res.status(500).send(err);
        res.send(rows);
    });
});

app.listen(3000, () => console.log("Serveur lancé sur http://localhost:3000"));
