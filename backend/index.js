const express = require("express");
const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./authRoutes");
const studentRoutes = require("./studentsRoute");

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL
    );
  `);
}

initDB();

app.use("/api/", authRoutes);
app.use("/api/students", studentRoutes);

app.listen(4000, () => {
  console.log("Backend running on port 4000");
});