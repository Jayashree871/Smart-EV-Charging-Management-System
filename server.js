const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "kara_app",
    password: process.env.DB_PASSWORD,
    database: "kara_db"
});

// Test database connection
app.get("/api/test", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS connected");

        res.json({
            message: "KARA backend connected to MySQL successfully!"
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`KARA Server running on port ${PORT}`);
});