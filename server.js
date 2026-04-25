const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const DB_FILE = 'db.json';

if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

function readDB() {
    return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.post('/api/appointments', (req, res) => {
    const { name, phone, date } = req.body;

    const db = readDB();

    db.push({
        id: Date.now(),
        name,
        phone,
        date
    });

    writeDB(db);

    res.send({ success: true });
});

app.get('/api/appointments', (req, res) => {
    res.send(readDB());
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Serveur OK"));
