const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const DB_FILE = 'db.json';

// Init DB
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({
        doctor: {
            name: "Cabinet Médical",
            speciality: "Médecin",
            phone: "212600000000"
        },
        appointments: []
    }, null, 2));
}

// Lire DB
function readDB() {
    return JSON.parse(fs.readFileSync(DB_FILE));
}

// Écrire DB
function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Ajouter RDV
app.post('/api/appointments', (req, res) => {
    const { name, phone, date } = req.body;

    const db = readDB();

    db.appointments.push({
        id: Date.now(),
        name,
        phone,
        date
    });

    writeDB(db);

    res.send({ success: true });
});

// Lire RDV
app.get('/api/appointments', (req, res) => {
    const db = readDB();
    res.send(db.appointments);
});

// Infos médecin
app.get('/api/doctor', (req, res) => {
    const db = readDB();
    res.send(db.doctor);
});

// Page accueil
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Lancer serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Serveur OK"));
