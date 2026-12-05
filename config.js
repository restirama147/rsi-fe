const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "web-rsi",
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to database");
});

app.get("/api/doctors", (req, res) => {
  db.query("SELECT * FROM doctors", (err, results) => {
    if (err) {
        res.status(500).send(err);
    } else {
    res.json(results);
    }
    });
});

// Endpoint untuk reels
app.get("/api/reels", (req, res) => {
  db.query("SELECT * FROM reels", (err, results) => {
    if (err) {
        res.status(500).send(err);
    } else {
        res.json(results);
    }
    });
});

app.get("/api/articles", (req, res) => {
    db.query("SELECT * FROM articles", (err, results) => {
    if (err) {
        res.status(500).send(err);
    } else {
        res.json(results);
    }
    });
});

// Jalankan server
const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
